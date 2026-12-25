---
title: Team
nav:
  order: 3
  tooltip: About our team
---

# {% include icon.html icon="fa-solid fa-users" %}Team

Science is a team endeavor. We strive to foster an inclusive, collaborative, and rigorous research environment - that starts with our people.

{% include section.html %}

{% comment %}
  Ordered by rank, then by tenure within each rank.
  To change the order, edit the rank list in _includes/member-list.html.
{% endcomment %}
{% include member-list.html %}

{% include section.html %}

## Who's been in the lab, and when

{% include gantt.html %}

{% include section.html background="images/background.svg" dark=true %}

{% include section.html %}

## Lab Pets

The most important members of the lab.

{% include member-list.html ranks="mascot" %}

{% include section.html background="images/background.svg" dark=true %}

{% include section.html %}

## Lab Alumni

We're proud of where our people go next.

{% include member-list.html ranks="alumni" %}

{% include section.html background="images/background.svg" dark=true %}
