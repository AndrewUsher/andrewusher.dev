---
date: 2021-09-15
liveProjectLink: https://github.com/AndrewUsher/mac-simple-setup
slug: 'mac-simple-setup'
summary: A command-line tool that checks which apps are already on a Mac and installs the missing ones with Homebrew.
title: Mac Simple Setup
mainImage:
  src: ./images/mac-simple-setup/mac.svg
  alt: Terminal illustration showing the list and use app commands followed by a Figma installation
---

## Setting up a second Mac

I wanted to keep a repeatable list of applications without assuming that every Mac starts empty. I paired each Homebrew cask name with the application name macOS uses on disk.

For example, Figma appears as `figma` in Homebrew and `Figma.app` in the Applications folder. The script checks Homebrew first and then looks in `/Applications`. If either check finds Figma, the script skips it. Otherwise it runs `brew install --cask figma`.

## Reviewing the batch

`mac-simple-setup list` previews the configuration. The command `mac-simple-setup use app` processes the entire app list, including Figma. I kept separate lists of installed, skipped, and failed items so that a single failed install wouldn’t prevent the remaining apps from being processed.
