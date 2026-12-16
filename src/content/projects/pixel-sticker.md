---
title: "Pixel Sticker"
headline: "Pixel Sticker"
subtitle: "An internal tool that turns AI images into real pixel art"
kind: "experiment"
year: "2026"
tags:
  - "Product design"
  - "AI image workflow"
  - "Prompt design"
  - "Full-stack development"
category: "Internal Tool, AI"
introduction: "Pixel Sticker is a tool I built to make artwork for Megalearn. AI draws the first version, the tool rebuilds it on a clean pixel grid, and I adjust the result until it's right."
order: 11
thumbnail: "/images/projects/pixel-sticker/tiny_fox.png"
thumbnailImages:
  - "/images/projects/pixel-sticker/tiny_fox.png"
  - "/images/projects/pixel-sticker/tiny_interface.png"
heroImages:
  - src: "/images/projects/pixel-sticker/interface.png"
    size: "large"
  - src: "/images/projects/pixel-sticker/game-who-eats-what.png"
    size: "small"
  - src: "/images/projects/pixel-sticker/game-multiply-divide.png"
    size: "small"
---

## My role

I designed and built the tool for my own work as Megalearn's designer. The interface is in React, and the image processing runs in Python on my computer.

## The problem

AI models can draw something that looks like pixel art. Zoom in, and the "pixels" have blurred edges, uneven sizes, and slightly different shades of the same colour. The picture can't be scaled, recoloured, or edited cleanly.

![What the AI drew|span:2|col:1](/images/projects/pixel-sticker/zoom-before.png)

![After the tool rebuilds it|span:2|col:3](/images/projects/pixel-sticker/zoom-after.png)

## How it works

- **Describe it.** I type a subject, and can add a reference image. The tool adds the same pixel art rules to every request, so I don't have to repeat them.
- **Rebuild it.** The tool finds the grid, gives each pixel a single colour, and removes the background. Grid detection uses the open-source Sprite Fusion Pixel Snapper.
- **Judge it.** I switch between the original and the result, then change the palette, size, or cleanup.
- **Use it.** I download a PNG or an SVG.

![The tool|span:3|col:2](/images/projects/pixel-sticker/interface.png)

## Design decisions

### Generate once, adjust freely

Every new AI image costs money and comes out different. The tool saves each original, so I can try new settings on the same picture without asking the AI again. The note under the button says so: "Reuses the saved original. No new image generation."

![One AI image in four palettes|span:4|col:1](/images/projects/pixel-sticker/palettes.png)

### Don't clean up too much

A stray dot might be a mistake, or it might be a sparkle I asked for. Cleanup has three levels, and each one explains what it removes. I decide what counts as noise.

## In use

In two weeks in November 2026, I generated 70 images with the tool. Several became thumbnails for Megalearn's games.

![A few of the results|span:4|col:1](/images/projects/pixel-sticker/sprites.png)

![Who Eats What?|span:1|col:1](/images/projects/pixel-sticker/game-who-eats-what.png)

![Multiply and Divide|span:1|col:2](/images/projects/pixel-sticker/game-multiply-divide.png)

![Where Does It Live?|span:1|col:3](/images/projects/pixel-sticker/game-where-does-it-live.png)

![Money|span:1|col:4](/images/projects/pixel-sticker/game-money.png)
