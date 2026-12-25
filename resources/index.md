---
title: Resources
nav:
  order: 5
  tooltip: Instruments, protocols, and shared knowledge
---

# {% include icon.html icon="fa-solid fa-screwdriver-wrench" %}Resources

What we can do, what we use to do it, and how we do it. Much of this is written for people in the lab, but we keep it public — protocols are more useful when they're shared, and prospective members and collaborators should be able to see what we work with.

{% include section.html %}

## Instruments &amp; capabilities

{% include list.html component="card" data="instruments" %}

{% include section.html %}

## Protocols &amp; guides

Written up by lab members, for lab members. If you follow one and it doesn't work, fix the protocol — that's the point of keeping them here.

{% include search-box.html %}

{% include search-info.html %}

{% include list.html data="protocols" component="post-excerpt" %}

{% comment %}
  HIDDEN FOR NOW - the Shared knowledge section.

  Everything from here to the closing tag on the last line of this file is kept
  in the file but not rendered.

  To bring it back: delete this opening line and the closing tag on the last
  line, then put a section separator back above the heading:
    {{ "{" }}% include section.html %}
## Shared knowledge

Things that aren't protocols but that we keep having to look up.

{% capture content %}

{% include card.html
  title="Joining the lab: your first week"
  link="resources"
  description="TODO: accounts, safety training, where things live, who to ask."
%}

{% include card.html
  title="Useful databases &amp; tools"
  link="resources"
  description="TODO: the transporter databases, alignment tools and structure viewers we use most."
%}

{% include card.html
  title="Writing &amp; figure conventions"
  link="resources"
  description="TODO: how we like figures, slides and manuscripts put together."
%}

{% endcapture %}

{% include grid.html content=content %}
{% endcomment %}
