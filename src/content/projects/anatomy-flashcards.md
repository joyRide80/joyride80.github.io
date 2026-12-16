---
title: "Anatomy Flashcards"
headline: "Anatomy Flashcards"
subtitle: "A working prototype for learning the body by its Latin names"
kind: "experiment"
year: "2026"
url: "anatomy-flashcards-flame.vercel.app"
urlLabel: "Try the prototype"
tags:
  - "Product design"
  - "Learning design"
  - "UX & UI design"
  - "Front-end: React, TypeScript, Three.js"
category: "Edtech, Health"
introduction: "Anatomy Flashcards is a pilot for students who need to know the bones, muscles, and arteries by name. It works in the browser without an account, and I'm getting feedback on it from health science students, such as future physiotherapists."
order: 12
thumbnail: "/images/projects/anatomy-flashcards/tiny_scapula.webp"
thumbnailImages:
  - "/images/projects/anatomy-flashcards/tiny_scapula.webp"
  - "/images/projects/anatomy-flashcards/tiny_biceps.webp"
heroImages:
  - src: "/images/projects/anatomy-flashcards/library.webp"
    size: "large"
  - src: "/images/projects/anatomy-flashcards/phone-point.webp"
    size: "small"
  - src: "/images/projects/anatomy-flashcards/phone-choice.webp"
    size: "small"
---

## My role

I designed and built the flashcards: the decks, the study modes, the review schedule, and the interface. The 3D viewer started from Human Atlas, an open-source project by Ashe Magalhaes, which I adapted for studying.

## The problem

Anatomy students have to learn hundreds of Latin names. A word list teaches the name, but not where the structure sits or what surrounds it. A 3D atlas shows all of that, but it doesn't ask you anything.

I wanted to see if one tool could do both.

## How it works

- **Pick a deck.** There are 23 ready-made decks, sorted by type and body region. The smallest has five cards.
- **Answer.** Each card shows one structure highlighted on the body, with its Latin name and its everyday name.
- **Come back.** A missed card returns after a minute. Cards you know return later and later.

## Design decisions

### Ask the same thing in different ways

Recognising a name in a list is easier than finding the structure yourself. The app switches between three tasks: recall the name, choose it from four, or point to it on an unlabelled picture.

![Point to the scapula|span:2|col:1](/images/projects/anatomy-flashcards/point-question.webp)

![The answer, shown in place|span:2|col:3](/images/projects/anatomy-flashcards/point-correct.webp)

### Make a wrong answer useful

When you choose the wrong name, the app shows the right one next to it and tells you when the card will return.

![A wrong answer|span:3|col:2](/images/projects/anatomy-flashcards/multiple-choice.webp)

### Keep the 3D one step away

A flat picture is quicker to study from, so the cards use still images. Once you've seen the answer, you can open the same structure in 3D, turn it around, and see what lies next to it.

![The biceps, opened from its card|span:3|col:2](/images/projects/anatomy-flashcards/explore-3d.webp)

## Where it is now

This is a working prototype, not a finished product. Students can study every deck today, in English, Norwegian, or Danish. Progress is saved in their own browser.

A feedback button sits on every screen and notes which card or page the student was on. What they tell me will decide which decks and tasks to build next.

## Credits

The skeleton, muscles, and joints come from [Z-Anatomy](https://www.z-anatomy.com/) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). The other structures come from [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/), © The Database Center for Life Science ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). The models were simplified and recoloured for the app, and the anatomy images on this page are shared under CC BY-SA 4.0.
