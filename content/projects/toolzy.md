---
date: 2022-03-25
liveProjectLink: https://toolzy.vercel.app/
slug: 'toolzy'
summary: A Remix prototype for a collection of calculators and color converters.
title: Toolzy
mainImage:
  src: ./images/toolzy/toolzy.png
  alt: Toolzy welcome page with a green header and a description of the planned utilities
---

## One home for small tools

I started Toolzy as a place to collect the little calculations and conversions that interrupt a larger task. A color converter is a good example. Given `#336699`, it would split the six digits into pairs and convert each pair from hexadecimal to decimal, producing `rgb(51, 102, 153)`.

I built the landing page in Remix and kept the shared header separate from the index route. That gives each planned utility a place for its own form and result while keeping the same navigation across pages.

The public prototype stops at the welcome page. For a working example of switching color formats, see [Huedini](/projects/huedini).
