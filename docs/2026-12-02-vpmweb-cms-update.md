# CMS update: Widget Lab moved to vpmweb.github.io

The vpm-widgets repo moved from `mhdesigns98` to the `VPMweb` org on 2026-12-02, so the Widget Lab
now lives at `https://vpmweb.github.io/vpm-widgets/`. Eight ACF code blocks on vpm.org still load
files from the old address. A temporary copy at `mhdesigns98.github.io/vpm-widgets` keeps them
working until these edits are done; delete it afterward.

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
episodes weren't scanned.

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

## Check after each save

- The logo (or leaf pattern) shows in the signup block.
- On the VHG page, "Latest Episodes" loads and the frame fits the playlist with no inner scrollbar.

When all eight are done, ask Claude to re-run the sitemap scan. It should find no
`mhdesigns98.github.io` references, and then the temporary `mhdesigns98/vpm-widgets` repo can be
deleted.
