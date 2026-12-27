---
date: 2026-12-27
liveProjectLink: https://huedini.andrewusher.dev/
slug: huedini
title: Huedini
summary: A color playground for exploring palettes, making gradients, and testing your eye with color games.
mainImage:
  src: ./images/huedini/huedini.png
  alt: Huedini showing the blue color 336699 with format and copy controls
---

I built [Huedini](https://github.com/AndrewUsher/huedini) around a small interaction. Press Space and the whole page changes color. The interesting part was figuring out how to keep a color once you stumbled across one you liked.

## Keeping a color while changing formats

A designer might send me a hex code, but I might want to adjust its lightness in HSL. I kept the choice of format separate from the color itself. Switching between HEX, RGB, and HSL leaves the background alone and doesn’t count as another roll in Rainbow Hunt.

The same idea carries over to sharing. [Open this rose color](https://huedini.andrewusher.dev/#d94d70) and choose Palette. The complementary swatch sits across the color wheel, while the tints below it show what happens as you mix in white.

![Huedini pairing rose with turquoise above a scale of lighter rose tints](./images/huedini/palette.png)

## Taking the color with you

Switch to Export and the same rose becomes the first stop of a gradient. With black as the second stop and the angle set to 135 degrees, you can compare the preview directly with the CSS below it.

![Rose fading to black at 135 degrees, with the CSS and two PNG download sizes](./images/huedini/export.png)

The two outputs serve different purposes. I can paste the CSS into a responsive component or download a fixed-size image for a phone wallpaper.
