---
title: "Megalearn AI"
headline: "Megalearn AI"
subtitle: "A family learning app, built by two people and their AI agents"
year: "2026"
url: "megalearn.ai"
tags:
  - "Product design"
  - "AI agent workflows"
  - "Game design"
  - "Art direction & illustration"
  - "Front-end: TypeScript, Three.js, Swift"
category: "Edtech, AI, Game Design"
introduction: "Megalearn helps children learn science, maths, and languages together with their family. Each game teaches first, then lets the child practise. The app is being tested on TestFlight and has not launched yet."
order: 9
thumbnail: "/images/projects/megalearn-ai/tiny_cardFlip.mp4"
thumbnailImages:
  - "/images/projects/megalearn-ai/tiny_cardFlip.mp4"
  - "/images/projects/megalearn-ai/tiny_frog-pond.png"
  - "/images/projects/megalearn-ai/tiny_gameLevel.png"
heroImages:
  - src: "/images/projects/megalearn-ai/cardFlip.mp4"
    size: "large"
  - src: "/images/projects/megalearn-ai/frog-pond.png"
    size: "small"
  - src: "/images/projects/megalearn-ai/gameLevel.png"
    size: "small"
---

## Role & Strategy

I co-founded Megalearn with a programmer, and we are a team of two. I design the product, the games, and the illustration style. I also build features in Swift and TypeScript by directing AI coding agents.

## From open world to guided learning

We started with a 3D world in the browser. Children explained what they thought would happen, tested the idea, and wrote about the result.

![|span:1|col:1](/images/projects/megalearn-ai/mission-overlay.png)

![|span:2|col:2](/images/projects/megalearn-ai/writing.png)

We tested it with parents, children, and teachers. Children liked the 3D world, but free exploration made structured learning difficult. Writing a journal, for example, was hard to blend into play.

So we refocused on families and on shorter games that teach one idea before asking questions about it. The 3D world is still there, now as one game among many.

![Playing as an animal in the iOS app|span:2|col:1](/images/projects/megalearn-ai/ios-roleplay.png)

![The encyclopedia|span:2|col:3](/images/projects/megalearn-ai/ios-encyclopedia.png)

## Teaching agents to draw like me

A learning app needs hundreds of pictures, and AI images drift in style. I wrote my illustration style down as skills: step-by-step instructions that an agent follows.

- **A person chooses.** Given only a title, the agent suggests two or three ideas and waits for a decision.
- **It works from my references.** If no reference shows what the picture needs, the agent stops and asks instead of inventing it.
- **It checks its own work.** A script measures how much of the picture each colour covers. The agent compares that with the target, fixes the biggest gap, and measures again.

![Frog pond|span:2|col:1](/images/projects/megalearn-ai/frog-pond.png)

![Hermit crab|span:2|col:3](/images/projects/megalearn-ai/hermit-crab.png)

![Puffin habitat|span:3|col:2](/images/projects/megalearn-ai/puffin-habitat.mp4)

## Designing for AI that can fail

- **Is the agent working, or stuck?** Our in-house tool used to say an agent was "thinking" as soon as a request was sent, even if nobody was there to read it. I changed it to show only what we know: the message was delivered. If the agent hasn't responded within two minutes, it says so and suggests what to check.
- **When the model misreads a word.** Vocabulary words were stored with a capital letter, so the model sometimes treated "Window" as a name. I fixed the word list sent to the model, the prompt, and the check on the answer, and added tests.
- **Characters that react.** In conversations, the AI tags each reply with an emotion, which changes the character's expression and the mood of the scene.

![|span:2|col:1](/images/projects/megalearn-ai/conversation1.png)

![|span:2|col:3](/images/projects/megalearn-ai/conversation2.png)

## Tools for building the world

- **Text to voxel models:** I built a pipeline that turns text prompts into 3D voxel models, reducing the manual work needed to fill each world.

![|span:3|col:2](/images/projects/megalearn-ai/cuteVoxel.mp4)

- **Procedural worlds:** I designed a modular terrain system that generates environments from settings such as humidity and temperature.

![|span:2|col:1](/images/projects/megalearn-ai/terrainEditor-shape.png)

![|span:1|col:3](/images/projects/megalearn-ai/terrainEditor-climate.png)

![|span:1|col:4](/images/projects/megalearn-ai/terrainEditor-surface.png)
