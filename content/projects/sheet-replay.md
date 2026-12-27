---
date: 2026-11-12
liveProjectLink: https://sheet-replay.vercel.app/
slug: sheet-replay
title: SheetReplay
summary: A browser tool that saves CSV cleanup steps as a recipe you can reuse even when columns move.
mainImage:
  src: ./images/sheet-replay/sheet-replay.png
  alt: SheetReplay showing three sample orders alongside the recipe editor
---

## Cleaning up the weekly orders file

I built [SheetReplay](https://github.com/AndrewUsher/sheet-replay) for a recurring chore. Every Monday, a supplier sends a fresh CSV. The orders change, but you still need to filter out cancelled orders, remove internal notes, and reformat the dates.

In SheetReplay, you can click a cell marked `Cancelled` to exclude matching rows. Each change becomes a step in a recipe you can save. The steps use column names, so the recipe still works if the supplier moves Status from the fourth column to the first.

## Checking the results

If a date comes through as `TBC`, SheetReplay keeps the original value and flags it for review. You can compare the rows before and after cleanup, then download the finished CSV. The file stays in your browser.
