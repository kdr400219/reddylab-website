# Updating reddy-lab.com

The site is a [Lab Website Template](https://greene-lab.gitbook.io/lab-website-template-docs)
site. You edit plain text files on GitHub; a robot rebuilds the site a couple of
minutes later. **You never need to install anything, and you can do all of this
from a browser or a phone.**

> **The easiest way:** open the **Reddy Lab Site Updater** (the interactive page
> Claude made). Fill in a form, press a button, and it opens GitHub with the file
> already written for you. Everything below is the same thing done by hand.

---

## The one rule

Every page and profile starts with a block between two lines of `---`. That block
is settings — spelling and indentation matter there. Everything *after* the second
`---` is ordinary text you can write however you like.

```
---
name: Jane Doe          <- settings. two spaces matter, quotes matter
role: postdoc
---

Jane studies...         <- ordinary text. write freely
```

If the site doesn't update after ~3 minutes, something in a settings block is
wrong. Open the **Actions** tab on GitHub; the failed run says which file.

---

## Add a lab member

1. Go to the [`_members`](https://github.com/kdr400219/reddylab-website/tree/main/_members) folder.
2. **Add file → Create new file**. Name it `firstname-lastname.md`.
3. Paste this and edit it:

```
---
name: Jane Doe, Ph.D.
image: images/jane-doe.jpg
role: postdoc
affiliation: Postdoctoral Researcher
start: 2026-02
links:
  email: janedoe@usf.edu
---

Jane did her PhD with ... She works on ... Outside the lab she ...
```

4. **Commit changes**.

`role:` must be one of: `pi`, `postdoc`, `phd`, `undergrad`, `programmer`,
`staff`, `mascot` (pets), `alumni`. It sets the icon and the colour of their bar
on the timeline.

`start:` is the month they joined, as `YYYY-MM`. It puts them on the Team page
timeline. Add `end: YYYY-MM` when they leave.

### Their photo

Upload it to the [`images`](https://github.com/kdr400219/reddylab-website/tree/main/images)
folder (**Add file → Upload files**), then point `image:` at it. Square photos
look best — roughly 600×600. Until there's a photo, point `image:` at one of the
lettered placeholders in `images/placeholders/`.

### When someone leaves

Edit their file: change `role:` to `alumni`, add `end: YYYY-MM`, and put where
they went into `description:` — e.g. `description: PhD Student · now at Genentech`.
They move from the team list to Lab Alumni automatically, and their timeline bar
stops at the right month.

### Lab pets

Exactly the same, with `role: mascot`. See `_members/pet-example.md`.

---

## Add a musing

Anyone in the lab can post one.

1. Go to [`_musings`](https://github.com/kdr400219/reddylab-website/tree/main/_musings).
2. **Add file → Create new file**, named `YYYY-MM-DD-a-short-title.md`.
3. Paste and edit:

```
---
title: What I learned from a failed purification
author: jane-doe
date: 2026-02-14
tags:
  - biochemistry
---

<!-- excerpt start -->
One or two sentences. This is what people see in the list.
<!-- excerpt end -->

The rest of the piece goes here. **Bold**, *italics*, [links](https://example.com),
lists and images all work.
```

`author:` is the *filename* of someone in `_members/`, without the `.md` — that's
how their portrait appears on the post.

---

## Add a protocol or guide

Same as a musing, but in the [`_protocols`](https://github.com/kdr400219/reddylab-website/tree/main/_protocols)
folder, and no date needed in the filename. It appears under **Protocols & guides**
on the Resources page. See `_protocols/expressing-and-purifying-a-transporter.md`
for the shape of one.

---

## Instruments and capabilities

Edit [`_data/instruments.yaml`](https://github.com/kdr400219/reddylab-website/blob/main/_data/instruments.yaml).
Each entry is one card:

```
- title: Äkta Pure 25 FPLC
  group: in-house        # in-house | shared | compute
  image: images/akta.jpg
  description: Protein purification, with a fraction collector and ...
```

---

## Publications

New papers appear **automatically**, pulled from Krishna's ORCID record once a
day. You usually don't have to do anything.

To add links to a paper — structures, raw data, a preprint — edit
[`_data/sources.yaml`](https://github.com/kdr400219/reddylab-website/blob/main/_data/sources.yaml),
find the paper by its DOI, and add a `buttons:` block:

```
  buttons:
    - type: preprint
      link: https://www.biorxiv.org/content/...
    - type: pdb
      text: 9BGY
      link: https://www.rcsb.org/structure/9BGY
    - type: emdb
      text: EMD-44526
      link: https://www.ebi.ac.uk/emdb/EMD-44526
    - type: data
      text: Raw data
      link: https://zenodo.org/records/...
    - type: code
      link: https://github.com/...
```

Available `type:` values are listed in `_data/types.yaml` — `preprint`,
`perspective`, `pdb`, `emdb`, `addgene`, `data`, `code`, `source`, `paper` and
more. `text:` overrides the default label; leave it out to use the default.

To **feature** a paper at the top of the page, add a line to
[`publications/index.md`](https://github.com/kdr400219/reddylab-website/blob/main/publications/index.md)
under *Selected Publications*.

---

## News posts

Files in [`_posts`](https://github.com/kdr400219/reddylab-website/tree/main/_posts),
named `YYYY-MM-DD-title.md`. Same shape as a musing.

---

## Changing wording on a page

Each tab is an `index.md` file in a folder named after it: `research/`, `team/`,
`publications/`, `philosophy/`, `resources/`, `musings/`, `news/`, `contact/`.
Open the file, press the pencil icon, edit, commit.

The lines in `{% ... %}` are instructions to the site builder — leave them alone
unless you know what they do. Everything else is ordinary text.

To **reorder the tabs**, change the `order:` number in each page's settings block.

---

## The look of the site

- Colours, fonts and spacing: [`_styles/-theme.scss`](https://github.com/kdr400219/reddylab-website/blob/main/_styles/-theme.scss)
- Everything specific to the Reddy Lab look (the aurora, glass cards, the hero):
  [`_styles/zz-deep-field.scss`](https://github.com/kdr400219/reddylab-website/blob/main/_styles/zz-deep-field.scss).
  Delete that one file and you're back to the plain template.
- The animated logo: `images/logo.svg`. It's inlined into every page, so it picks
  up the theme colours; `--rl-green` and `--rl-purple` in `_styles/-theme.scss`
  control its two inks.
- The site is dark by default and has a light theme too — the sun/moon toggle is
  in the footer.

---

## Checking your work before it goes live

Open a **pull request** instead of committing straight to `main`. GitHub builds a
preview of your branch and posts a link in the PR. When it looks right, merge.

For anything bigger, the template's own docs are good:
<https://greene-lab.gitbook.io/lab-website-template-docs>
