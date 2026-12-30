---
date: 2026-12-27
liveProjectLink: https://huedini.andrewusher.dev/
slug: huedini
title: Huedini
summary: Build a palette from a photo, check text contrast, share a gradient, or play the daily Rainbow Hunt.
mainImage:
  src: ./images/huedini/huedini.png
  alt: Huedini showing the blue color 336699 with format and copy controls
---

I built [Huedini](https://github.com/AndrewUsher/huedini) around a small interaction. Press Space and the whole page changes color. The interesting part was figuring out how to keep a color once you stumbled across one you liked.

## Finding a color again

**Recent colors** shows the last 30 colors in this tab. If I roll past a shade I like, I can pick it out of the lineup. When I want more colors like it, I can narrow the hue, saturation, and lightness ranges, preview the results, and save those settings as a named preset.

A photo works as a starting point, too. Huedini picks out up to five common colors from a PNG or JPEG without uploading the image. To sample a particular pixel, click it or focus the image, move with the arrow keys, and press Enter.

I use **Favorites** to keep a shortlist. Changes sync across tabs in the same browser, and I can undo a removal. With two or more favorites, I can play them as a full-page slideshow. To move them to another browser, I can download a JSON backup and preview which colors an import will add before merging it.

## Building a palette

[Open this rose color](https://huedini.andrewusher.dev/#d94d70) and choose **Palette**. Click the turquoise swatch to make it the new base color. The whole scale changes with it. Switch between HEX, RGB, and HSL and only the label changes.

![Huedini pairing rose with turquoise above a scale of lighter tints and darker shades](./images/huedini/palette.png)

For a wider palette, try **Split-complementary** to see the colors on either side of turquoise, or **Square** to get four colors equally spaced around the wheel. **Copy scale CSS** turns the tints and shades into numbered CSS variables.

The contrast checker shows how a text color looks against the background and reports WCAG AA and AAA results for normal and large text. If normal text falls short of AA, it suggests black or white and shows the contrast ratio before you apply it.

## Sharing a gradient

[Try the rose-to-black gradient](https://huedini.andrewusher.dev/#gradient-d94d70-000000-135). The link stores both colors and the angle, so anyone opening it can pick up where I left off.

![Rose fading to black at 135 degrees, with the CSS, a share button, and three PNG sizes](./images/huedini/export.png)

I can use the CSS in a responsive component or download a PNG. Gradients and solid wallpapers both come in portrait, landscape, and 2048 × 2048 square sizes.

## Playing with color

**Guess the Hex** gives you three codes and a background to match. After five rounds, you can compare each missed guess with the answer side by side.

In **Daily Rainbow Hunt**, everyone gets the same sequence of colors each UTC day. Collect all seven stripes to keep your streak going. Huedini tracks your current and longest streaks in the browser. You can copy a finished rainbow as a striped CSS gradient, including past wins from the standard hunt gallery.
