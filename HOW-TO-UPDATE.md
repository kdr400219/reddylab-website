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

## Previewing the site before it goes live

### The easy way: open a pull request

Push your branch, open a PR, and GitHub builds the whole site for you and
posts a preview link as a comment on the PR. There is nothing to install.

The preview lands at:

    https://www.reddy-lab.com/preview/pr-<number>/

Two things worth knowing:

- The PR build runs the **citation update first**, and the preview build only
  runs if that succeeds (`needs: update-citations`). If the preview never
  appears, look at the citation job first — it is usually ORCID being slow or
  briefly unavailable, and re-running the job fixes it.
- The preview is committed to the `gh-pages` branch in a `preview/` folder. It
  does **not** touch the live site; the live pages are rebuilt only when
  something is merged into `main`. Previews for closed PRs are cleaned up
  automatically.

To re-run a failed check: **Actions** tab → the failed run → **Re-run jobs** →
*Re-run failed jobs*. Or close and reopen the PR, which triggers the whole
thing again.

### The thorough way: build it on your own machine

Useful when you are changing styles and want to see it immediately, without a
commit for every tweak. The repo ships a Docker setup that installs Ruby,
Jekyll and the citation tooling for you — you do not need Ruby on your Mac.

1. Install [Docker Desktop](https://www.docker.com/products/docker-desktop/) and open it.
2. In Terminal:

   ```
   cd ~/path/to/reddylab-website
   bash .docker/run.sh
   ```

3. Wait for it to finish (the first run takes a few minutes), then open
   <http://localhost:4000>.

It reloads as you save files. Press `Ctrl+C` to stop.

On an Apple Silicon Mac, if the image refuses to build, edit `.docker/run.sh`
and set `PLATFORM="--platform linux/amd64"` near the top.

### Without Docker

If you would rather run Jekyll directly, you need Ruby 3.1+ and Bundler:

```
cd ~/path/to/reddylab-website
bundle install
bundle exec jekyll serve --livereload
```

macOS ships an old system Ruby, so this usually means installing a newer one
first (`brew install ruby`, then adding it to your `PATH`). The Docker route
above avoids all of that.

### What a broken build looks like

Jekyll fails loudly and names the file and line. The usual causes, in order of
likelihood:

- A settings block (between the `---` lines) with bad indentation, a stray
  colon, or an unquoted value containing a colon. Wrap the value in quotes.
- A `{% ... %}` tag opened and never closed — every `{% if %}` needs an
  `{% endif %}`, every `{% for %}` an `{% endfor %}`.
- An `author:` or `image:` pointing at something that does not exist. This one
  does **not** break the build; it just shows a fallback image or a plain name.

---

## Hidden sections, and how to bring them back

Three things are written and working but hidden from the live site. Nothing was
deleted — each is one or two lines away from reappearing.

### Our Philosophy

`philosophy/index.md` starts with `published: false`. That keeps the page out of
the built site entirely: no nav entry, and its URL 404s.

**To unhide:** delete the `published: false` line. The `nav:` block below it
already puts the tab back in the right position.

### Musings

Two things hide this one, because the tab and the individual posts are separate:

1. `musings/index.md` starts with `published: false` — same as above.
2. `_config.yaml` sets the `musings:` collection to `output: false`, so each
   musing in `_musings/` stops getting its own page.

**To unhide:** delete `published: false` from `musings/index.md`, **and** change
`output: false` back to `output: true` under `musings:` in `_config.yaml`. Doing
only the first leaves every post on the list linking to a 404.

Note the Site Updater still offers a Musings tab. Anything written there lands
in `_musings/` correctly and simply waits, unseen, until the tab is unhidden.

### Shared knowledge, on the Resources page

This one is a section inside a page rather than a page of its own, so it is
wrapped in a Liquid comment. Open `resources/index.md`: everything from the
`comment` tag down to the closing tag on the last line is kept in the file but
not rendered.

**To unhide:** delete those two tag lines, then put a separator back above the
heading so it does not run into the section before it:

```
{% raw %}{% include section.html %}{% endraw %}
```
