---
date: 2021-12-31
liveProjectLink: https://rick-and-morty-remix.vercel.app/
slug: 'mortypedia'
summary: A Rick and Morty reference site for exploring characters, locations, and episodes.
title: Mortypedia
mainImage:
  src: ./images/mortypedia/morty.png
  alt: Mortypedia home screen with Characters, Locations, and Episodes navigation
---

## Browsing without losing your place

I organized Mortypedia around three ways into the series. Characters lets you browse faces and names, Locations groups places with their dimensions, and Episodes gives you a way to look up a story by episode.

For the character directory, I wanted readers to be able to compare new results with characters they’d already seen. I used a Remix loader to read the requested page number and fetch that page from the Rick and Morty API.

The first set of characters arrives with the route. When someone asks for more, a Remix fetcher requests the next page and appends those characters to the list. That keeps earlier results within scrolling distance, at the cost of a longer page as the reader explores.
