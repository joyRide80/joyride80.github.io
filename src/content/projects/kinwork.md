---
title: "KinWork"
headline: "KinWork"
subtitle: "A staff calendar that warns, and lets the manager decide"
year: "2025-2026"
url: "kinwork.net"
tags:
  - "Product design"
  - "UX & UI design"
  - "Design system"
  - "Full-stack development with AI agents"
category: "SaaS, Productivity"
introduction: "KinWork helps independent restaurants in Norway plan their week. Managers build the schedule and see a warning when a shift breaks the rules on rest and working hours. Staff see their shifts in Norwegian, English, or Thai."
order: 10
thumbnail: "/images/projects/kinwork/tiny_dashboard.png"
thumbnailImages:
  - "/images/projects/kinwork/tiny_dashboard.png"
  - "/images/projects/kinwork/tiny_warning.png"
  - "/images/projects/kinwork/tiny_staff-thai.png"
heroImages:
  - src: "/images/projects/kinwork/dashboard.png"
    size: "large"
  - src: "/images/projects/kinwork/warning-detail.png"
    size: "small"
  - src: "/images/projects/kinwork/staff-thai.png"
    size: "small"
---

## My role

I designed, built, and launched KinWork on my own, with AI coding agents that I direct. It runs on React, Node.js, and MongoDB. A phone app in React Native is in development.

## The problem

Many small restaurants plan shifts on paper or in a spreadsheet. The kitchen and the floor may not share a language, and every week has to respect Norwegian rules on rest, breaks, and working hours. A mistake is easy to make and hard to see.

## Design decisions

### Warn, don't block

When a manager adds a shift, KinWork checks it against the ordinary limits in Arbeidsmiljøloven, the Norwegian Working Environment Act. If something is wrong, it says what and by how much, such as 10 hours of rest where the rule is 11.

The manager can still assign the shift. Some workplaces have agreements that allow exceptions, and the system can't know about them. It explains the problem, and the person decides.

![The warning names each rule and the actual hours|span:3|col:2](/images/projects/kinwork/warning.png)

### One week, two questions

A manager asks two things of the same schedule: "Is every station covered?" and "Is each person's week fair?" The planner answers both with one switch. Work view groups shifts by station, and Employee view gives each person a row.

![Work view|span:2|col:1](/images/projects/kinwork/dashboard.png)

![Employee view|span:2|col:3](/images/projects/kinwork/week.png)

### Open shifts people can trust

Managers can open a period and let staff pick their own shifts. The first to join each shift gets it when joining closes, and everyone else keeps a place on the waiting list. The rules are written on the page, so nobody has to guess why they did or didn't get a shift.

![Open shifts|span:3|col:2](/images/projects/kinwork/open-shifts.png)

### Everyone reads their own language

Each person chooses Norwegian, English, or Thai. The manager can plan in one language while the team reads the same schedule in another.

![The same schedule in Thai|span:1|col:2](/images/projects/kinwork/staff-thai.png)

## A design system that checks itself

AI agents write code quickly, and small inconsistencies spread just as fast. I gave every colour a named role, such as "caution" or "brand", and wrote down when to use it. An automated check rejects any colour outside the system and suggests the right role instead.

## Where it is now

The web app is live, and I'm offering it to the first restaurants in Oslo and Viken. The screens on this page show a made-up restaurant.
