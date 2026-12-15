---
title: "Klara Karbon"
headline: "Klara Karbon"
subtitle: "Carbon accounting that shows its work"
year: "2023-2024"
url: "klarakarbon.no"
tags:
  - "Product design"
  - "Prototyping"
  - "User research"
  - "User interview"
  - "User testing"
  - "UI design"
  - "Design system"
  - "Branding"
category: "Climatetech, AI"
introduction: "Klara helps small Norwegian businesses calculate emissions from their accounting data. It imports invoice lines, matches them to emission factors with OCR and GPT, and shows how each result was calculated so users can review and correct it."
order: 6
thumbnail: "/images/projects/klara/tiny_thumbnail.png"
thumbnailImages:
  - "/images/projects/klara/tiny_thumbnail.png"
  - "/images/projects/klara/tiny_klaraGraph.png"
heroImages:
  - src: "/images/projects/klara/klaraGraph.png"
    caption: ""
    size: "large"
  - src: "/images/projects/klara/thumbnail.png"
    caption: ""
    size: "small"
---

## My role

I was the sole designer on a small team. I interviewed sustainability experts and potential customers, then turned the findings into wireframes, prototypes, and the product's design system. After the MVP launched, I revised the workflow using feedback from beta customers. I also designed the Klara name, logo, and colour palette.

<div class="project__content-row-break" aria-hidden="true"></div>

![|span:1|col:2|cycle:/images/projects/klara/sketch01.png,/images/projects/klara/sketch02.png,/images/projects/klara/sketch03.png](/images/projects/klara/klara_first_icon.png)
![Use pictures of the animals as part of the branding concept|span:1|col:3](/images/projects/klara/klara_blackcloud.png)

## Discovery and research

None of us were carbon accountants, so I interviewed sustainability experts in Norway and took an online course on sustainability with my team. We also analysed existing carbon accounting solutions on the market.

## Key findings and challenges

We found two problems:

- **Calculations were hard to inspect.** Users could see an emissions total but not always how the system reached it.
- **The tools assumed expert knowledge.** Small businesses needed to understand the calculation well enough to check it without hiring a sustainability specialist.

## Design process

### Simplifying the workflow

Users import invoices from their accounting software. OCR and GPT then map each invoice line to an emission factor. The navigation follows the three parts of that job:

- Transaction page: Users can view and edit imported invoices, along with calculated emissions and categories.
- Emissions page: This page displays emission values by category, so users can see where most of their emissions come from.
- Overview: A dashboard-style page showing the total emissions for all categories.

![Transactions page|span:3|col:2](/images/projects/klara/transaction-page.png)

![Emissions page|span:2|col:1](/images/projects/klara/emission-page.png)

![Overview page|span:2|col:3](/images/projects/klara/overview-page.png)

### User testing and iteration

We tested a high-fidelity prototype without giving participants a tutorial. When first-time users missed important steps, we added guidance at those points in the workflow.

### Prioritising accuracy and transparency

Many tools estimate emissions from the amount spent. We calculated them from the activity itself, such as litres of fuel, which is more precise.

The interface shows the inputs behind each calculation and lets users edit them. The two screens below show how the Transaction Detail page changed after the MVP:

![Before and After MVP |span:3|col:2](/images/projects/klara/compare_big.png)

<strong>Before MVP</strong> Our initial design assumed expert users who would understand the calculation and emission factors. The interface focused on displaying results and emission factors from trusted sources.

<strong>After MVP</strong> We redesigned the UI for regular users with limited knowledge of carbon emissions. The new design walks through the calculation and gives less space to emission factor sources.

## Launch and outcome

Klara launched its MVP in April 2024. Feedback from beta customers changed our assumption about the audience: the product had to work for regular business users, not only sustainability experts. We redesigned the interface around that audience, refined the approval flow, and added integrations with more accounting systems.
