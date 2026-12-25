# CMS update: Widget Lab moved to vpmweb.github.io

The vpm-widgets repo moved from `mhdesigns98` to the `VPMweb` org on 2026-12-02, so the Widget Lab
now lives at `https://vpmweb.github.io/vpm-widgets/`. Eight ACF code blocks on vpm.org still load
files from the old address, and a sidebar widget and a GTM tag may too. A temporary copy at
`mhdesigns98.github.io/vpm-widgets` keeps them working. Don't delete it when the eight blocks are
done: everything under "Before deleting the temporary copy" has to be true first.

## The one change

In each block below, find and replace every:

```
mhdesigns98.github.io
```

with:

```
vpmweb.github.io
```

Change nothing else. On the Virginia Home Grown episodes block this updates two lines: the
iframe `src` and the `e.origin` check in the script under it. Both must change, or the
iframe stops resizing.

## Where the blocks are

Found by scanning every page, show, event and category page in the sitemap (163 URLs). Posts and
episodes weren't scanned, so this list may not be complete. See the next section.

| # | Page | Edit | Block | Old addresses in it |
|---|------|------|-------|---------------------|
| 1 | [Homepage](https://www.vpm.org/) | [page 444112](https://www.vpm.org/wp-admin/post.php?post=444112&action=edit) | Code block in the news sidebar (Morning Monitor signup) | 1 |
| 2 | [About](https://www.vpm.org/about/) | [page 411210](https://www.vpm.org/wp-admin/post.php?post=411210&action=edit) | Code block in the right column (Weekly Update signup) | 1 |
| 3 | [Elections](https://www.vpm.org/elections/) | [page 466103](https://www.vpm.org/wp-admin/post.php?post=466103&action=edit) | Morning Monitor signup code block | 1 |
| 4 | [News](https://www.vpm.org/news/) | [page 486602](https://www.vpm.org/wp-admin/post.php?post=486602&action=edit) | Morning Monitor signup code block | 1 |
| 5 | [Morning Monitor signup](https://www.vpm.org/vpm-morning-monitor-signup/) | [page 411330](https://www.vpm.org/wp-admin/post.php?post=411330&action=edit) | Morning Monitor signup code block | 1 |
| 6 | [General Assembly category](https://www.vpm.org/category/general-assembly/) | [category 869](https://www.vpm.org/wp-admin/term.php?taxonomy=category&tag_ID=869) | Morning Monitor signup code block | 1 |
| 7 | [Virginia Home Grown show](https://www.vpm.org/shows/virginia-home-grown/) | [show 486707](https://www.vpm.org/wp-admin/post.php?post=486707&action=edit) | "Latest Episodes" code block (iframe + script) | 2 |
| 8 | Same show page | same | Right-column code block (Virginia Home Grown signup, leaf pattern) | 1 |

## Two more places to check

These come from `widgets/morning-monitor-signup/README.md`, checked 2026-10-16. They have not been
re-verified since the move, so look at what each one loads now.

- **WP widget `custom_html-6`** (Appearance > Widgets): the Morning Monitor signup in the sidebar of
  every article and episode.
- **GTM Morning Monitor popup tag**: if its `LOGO_URL` still uses the old address, re-paste the tag
  from `widgets/vpm-morning-monitor-popup/index.html`, which already has the new one, and publish.

The old address in either place may point at `widgets/morning-monitor-signup/assets/`. That folder
is still in this repo, and `morning-monitor-lockup.svg` is the only file in it. If the address ends
in that file, swapping the host is enough. If it names any other file, open the new address in a
browser before saving.

## Check after each save

- The logo (or leaf pattern) shows in the signup block.
- On the VHG page, "Latest Episodes" loads and the frame fits the playlist with no inner scrollbar.

## Before deleting the temporary copy

Delete the temporary `mhdesigns98/vpm-widgets` repo only when all of these are true:

- [ ] All eight blocks above are edited.
- [ ] `custom_html-6` is checked, and updated if it used the old address.
- [ ] The GTM popup tag is checked, and re-pasted and published if it used the old address.
- [ ] A read-only search of the whole WordPress database (posts, postmeta, termmeta, options) finds
  no `mhdesigns98.github.io`. For example:

  ```
  wp search-replace 'mhdesigns98.github.io' 'vpmweb.github.io' --all-tables --dry-run --report-changed-only
  ```

  Keep `--dry-run`: with it, the command only counts matches. Without it, it rewrites the
  database. Saved revisions can still hold the old address after a block is fixed, so check
  whether any remaining match is only a revision before treating it as live.
- [ ] A re-run of the sitemap scan (ask Claude) finds no `mhdesigns98.github.io`.

The database search doesn't cover GTM, and the sitemap scan doesn't cover posts and episodes, so
neither one replaces the other checks.
