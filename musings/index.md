---
# HIDDEN FOR NOW.
# `published: false` keeps this page out of the built site entirely: it does not
# appear in the nav and its URL 404s.
#
# To bring it back:
#   1. delete the `published: false` line below, and
#   2. in _config.yaml, set the `musings:` collection back to `output: true`
#      so each individual musing gets its own page again.
published: false
title: Musings
nav:
  order: 6
  tooltip: Perspectives from the lab
---

# {% include icon.html icon="fa-solid fa-pen-nib" %}Musings

Short pieces by members of the lab: half-formed ideas, papers we keep thinking about, things we got wrong, advice we wish we'd had, and the occasional rant. Anyone in the lab can write one, and they're the author's own view rather than the lab's official position.

{%
  include button.html
  type="docs"
  text="How to write one"
  link="https://github.com/kdr400219/reddylab-website/blob/main/HOW-TO-UPDATE.md#add-a-musing"
%}

{% include section.html %}

{% include search-box.html %}

{% include search-info.html %}

{% include list.html data="musings" component="post-excerpt" %}
