---
date: 2022-07-07
liveProjectLink: https://doglia.vercel.app/
slug: 'doglia'
summary: Browse dog breeds by name and open a gallery of photos for each breed.
title: Doglia
mainImage:
  src: ./images/doglia/doglia.png
  alt: Six beagle photos in the Doglia breed gallery
---

## From a breed name to a gallery

I built Doglia so someone could pick a breed from a list and immediately see how different individual dogs can look. Open the [beagle gallery](https://doglia.vercel.app/breeds/beagle), for example, and the photos fill one column on a phone and up to five on a larger screen.

I used the breed list from the Dog API to generate routes in Next.js. Each breed page requests 20 random images when it’s generated. The word “random” raised a question. Should the gallery change every time someone refreshes?

I set the page to become eligible for regeneration after ten hours. Visitors can return to the same set of pictures for a while, and the site can periodically pick up new ones without making every visitor wait for a fresh API request.
