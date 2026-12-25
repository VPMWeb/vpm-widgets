#!/usr/bin/env node
// ship-lint-pr: runs ship-lint on the builds a branch changes and fails only on the fails it adds.
// CI runs it on every pull request (.github/workflows/ship-lint.yml). README.md has the details.
//
//   node tools/ship-lint/ship-lint-pr.mjs [--base <commit>]     (default origin/main)
//
// Exit 0 = no new fails, 1 = new fails, 2 = something broke (a lint crash, a git error).

import { spawnSync } from 'node:child_process';
import { appendFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../..');
const isDir = (p) => existsSync(p) && statSync(p).isDirectory();

// Every command gets an argument array, never a shell string: folder names come from the PR.
function exec(cmd, args) {
  const r = spawnSync(cmd, args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28, timeout: 120_000 });
  if (r.error) throw new Error(`${cmd} ${args.join(' ')}: ${r.error.message}`);
  return r;
}
function git(...args) {
  const r = exec('git', ['--literal-pathspecs', ...args]);
  if (r.status !== 0) throw new Error(`git ${args.join(' ')} failed: ${r.stderr}`);
  return r.stdout;
}

// ---------- what changed ----------

// { path, from }: from is the old path when git sees a rename. Compares the working tree, so
// uncommitted and untracked files count when you run it locally.
function changedFiles(base) {
  const out = [];
  const parts = git('diff', '--name-status', '-M', '-z', base, '--').split('\0');
  for (let i = 0; i < parts.length - 1; ) {
    const status = parts[i++];
    const from = /^[RC]/.test(status) ? parts[i++] : null;
    out.push({ path: parts[i++], from });
  }
  const untracked = git('ls-files', '--others', '--exclude-standard', '-z').split('\0').filter(Boolean);
  return [...out, ...untracked.map((path) => ({ path, from: null }))];
}

// A build folder plus its sub-builds, by the same rule as ship-lint's "note: sub-builds" line.
function withSubBuilds(build) {
  const dir = join(ROOT, build);
  const subs = readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !['sections', 'demo', 'reference', 'src', 'assets'].includes(d.name))
    .filter((d) => ['index.html', 'html.html'].some((f) => existsSync(join(dir, d.name, f))));
  return [build, ...subs.map((d) => `${build}/${d.name}`)];
}

// Where a build lived in the base: the same path, or the folder it was renamed from, or null if new.
function baselinePath(build, baseRoot, changes) {
  if (isDir(join(baseRoot, build))) return build;
  const votes = new Map();
  for (const { path, from } of changes) {
    if (!from || !path.startsWith(`${build}/`)) continue;
    const tail = path.slice(build.length);
    const old = from.endsWith(tail) ? from.slice(0, -tail.length) : '';
    if (/^(widgets|pages)\/[^/]+(\/[^/]+)?$/.test(old) && !existsSync(join(ROOT, old))) votes.set(old, (votes.get(old) || 0) + 1);
  }
  return [...votes].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
}

// ---------- lint ----------

// The parsed report, or null when there's nothing to lint. Anything else throws. A Node crash also
// exits 1, so the exit code only counts when a matching JSON report came with it.
function lint(root, build) {
  const r = exec(process.execPath, [join(root, 'tools/ship-lint/ship-lint.mjs'), build, '--json']);
  if (r.status === 2 && /; nothing to check\.\s*$/.test(r.stderr)) return null;
  let report;
  try {
    report = JSON.parse(r.stdout);
  } catch {}
  const fails = report?.findings?.filter((f) => f.sev === 'fail').length;
  if (fails === undefined || r.status !== (fails ? 1 : 0)) {
    throw new Error(`ship-lint crashed on ${build} (exit ${r.status ?? r.signal})\n${r.stderr.slice(0, 4000)}`);
  }
  return report;
}

// The base tree in a temp folder, with this branch's ship-lint copied over its own, so a rule
// change applies to both sides.
function extractBase(base) {
  const tmp = mkdtempSync(join(tmpdir(), 'ship-lint-'));
  process.on('exit', () => rmSync(tmp, { recursive: true, force: true }));
  const tree = join(tmp, 'base');
  mkdirSync(tree);
  git('archive', '--format=tar', '-o', join(tmp, 'base.tar'), base);
  const r = exec('tar', ['-xf', join(tmp, 'base.tar'), '-C', tree]);
  if (r.status !== 0) throw new Error(`tar failed: ${r.stderr}`);
  rmSync(join(tree, 'tools/ship-lint'), { recursive: true, force: true });
  cpSync(HERE, join(tree, 'tools/ship-lint'), { recursive: true });
  return tree;
}

// ---------- compare ----------

const squash = (s) => s.replace(/\s+/g, ' ').trim();
const fileIn = (f, report) => f.file.slice(report.build.length + 1); // '' for a whole-build finding

// What makes two fails the same: the check and its message, never the line number. The unscoped
// message also lists every prefix in the build, so only its selector counts.
const identity = (f) => `${f.check}\0${squash(f.check === 'unscoped-selector' ? f.msg.replace(/^(`[^`]*`) has no .*$/s, '$1') : f.msg)}`;

// Lines the branch added or changed in one file.
function addedLines(base, file) {
  const lines = new Set();
  for (const m of git('diff', '-U0', '--no-color', '--no-ext-diff', base, '--', file).matchAll(/^@@ -\S+ \+(\d+)(?:,(\d+))? @@/gm)) {
    for (let i = 0; i < Number(m[2] ?? 1); i++) lines.add(Number(m[1]) + i);
  }
  return lines;
}

// Pairs each old fail with one current fail. Whatever has no partner is new.
function newFails(head, old, base) {
  const fails = head.findings.filter((f) => f.sev === 'fail');
  if (!old) return fails;
  const touched = new Map();
  const isTouched = (f) => {
    if (!f.line) return false;
    if (!touched.has(f.file)) touched.set(f.file, addedLines(base, f.file));
    return touched.get(f.file).has(f.line);
  };
  // Untouched lines pair up first, so when a PR repeats an old fail the added copy is the one reported.
  const open = [...fails.filter((f) => !isTouched(f)), ...fails.filter(isTouched)];
  const pair = (oldFail, sameFile) => {
    const i = open.findIndex((f) => identity(f) === identity(oldFail) && (!sameFile || fileIn(f, head) === fileIn(oldFail, old)));
    if (i !== -1) open.splice(i, 1);
    return i !== -1;
  };
  const unpaired = old.findings.filter((f) => f.sev === 'fail' && !pair(f, true));
  // Fails whose file is gone (renamed, or split into html/css/js) may have moved to another file.
  for (const f of unpaired) if (!head.files.includes(fileIn(f, old))) pair(f, false);
  return fails.filter((f) => open.includes(f));
}

// ---------- report ----------

// Findings quote PR content. Keep each on one line and break up "##[", so none of it can be read
// as a GitHub Actions workflow command.
const clean = (s) => {
  const t = squash(s.replace(/[\x00-\x1f\x7f]/g, ' ')).replaceAll('##[', '## [');
  return t.length > 300 ? `${t.slice(0, 300)}…` : t;
};
const html = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const describe = (f) => clean(`${f.file}${f.line ? `:${f.line}` : ''}  [${f.check}] ${f.msg}`);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function annotate(f) {
  const esc = (s) => clean(s).replace(/%/g, '%25');
  const prop = (s) => esc(s).replace(/:/g, '%3A').replace(/,/g, '%2C');
  const where = f.line ? `file=${prop(f.file)},line=${f.line},` : '';
  console.log(`::error ${where}title=${prop(`ship-lint ${f.check}`)}::${esc(f.line ? f.msg : `${f.file}: ${f.msg}`)}`);
}

function print(results, headline) {
  const md = ['## ship-lint', '', `**${headline}**`, ''];
  console.log(`ship-lint: ${headline}`);
  for (const { build, note, groups } of results) {
    const title = clean(`${build}: ${note}`);
    console.log(`\n${title}`);
    md.push(`<h3>${html(title)}</h3>`, '');
    for (const [label, mark, items, isOpen] of groups) {
      if (!items.length) continue;
      console.log(`  ${label} (${items.length})`);
      for (const f of items) console.log(`    ${mark} ${describe(f)}`);
      const shown = items.slice(0, isOpen ? 200 : 30).map((f) => html(describe(f)));
      if (items.length > shown.length) shown.push(`…and ${items.length - shown.length} more in the job log.`);
      md.push(`<details${isOpen ? ' open' : ''}><summary>${label} (${items.length})</summary>`, '', `<pre>${shown.join('\n')}</pre>`, '', '</details>', '');
    }
  }
  const footer = 'This covers only what a file scan can see. /vpm-ship is still required before pasting into a CMS.';
  console.log(`\n${footer}`);
  md.push(footer, '');
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, md.join('\n'));
}

// ---------- main ----------

function main() {
  const args = process.argv.slice(2);
  if (args.length && (args.length !== 2 || args[0] !== '--base' || args[1].startsWith('-'))) {
    throw new Error('Usage: node tools/ship-lint/ship-lint-pr.mjs [--base <commit>]');
  }
  const base = git('merge-base', args[1] || 'origin/main', 'HEAD').trim();
  const changes = changedFiles(base);
  const touched = changes.flatMap((c) => [c.path, c.from || '']).map((p) => p.match(/^(?:widgets|pages)\/[^/]+(?=\/)/)?.[0]);
  const folders = [...new Set(touched.filter(Boolean))].sort();
  if (!folders.length) return print([], 'No widget or page builds changed; nothing to lint.');

  let baseRoot;
  const results = [];
  const added = [];
  for (const folder of folders) {
    if (!isDir(join(ROOT, folder))) {
      results.push({ build: folder, note: 'removed or renamed, skipped', groups: [] });
      continue;
    }
    for (const build of withSubBuilds(folder)) {
      const head = lint(ROOT, build);
      if (!head) {
        results.push({ build, note: 'nothing to lint, skipped', groups: [] });
        continue;
      }
      const fails = head.findings.filter((f) => f.sev === 'fail');
      const warns = head.findings.filter((f) => f.sev === 'warn');
      let fresh = [];
      let origin = '';
      if (fails.length) {
        baseRoot ??= extractBase(base);
        const from = baselinePath(build, baseRoot, changes);
        origin = !from ? ' (new build)' : from !== build ? ` (compared with ${from})` : '';
        fresh = newFails(head, from && lint(baseRoot, from), base);
      }
      const existing = fails.filter((f) => !fresh.includes(f));
      added.push(...fresh);
      results.push({
        build,
        note: `${fresh.length} new, ${existing.length} existing, ${plural(warns.length, 'warning')}${origin}`,
        groups: [
          ['New fails: fix these', '✗', fresh, true],
          ['Existing fails: not blocking', '-', existing, false],
          ['Warnings: not blocking', '!', warns, false],
        ],
      });
    }
  }
  print(results, added.length ? `${plural(added.length, 'new fail')} to fix.` : 'No new fails.');
  if (process.env.GITHUB_ACTIONS) added.forEach(annotate);
  if (added.length) process.exitCode = 1;
}

try {
  main();
} catch (e) {
  // "| " keeps a crash message that quotes PR content from being read as a workflow command.
  console.error(String(e.stack || e).replaceAll('##[', '## [').split(/\r\n|\r|\n/).map((l) => `| ${l}`).join('\n'));
  if (process.env.GITHUB_ACTIONS) console.log('::error title=ship-lint::ship-lint could not finish, so this check fails. See the job log.');
  process.exitCode = 2;
}
