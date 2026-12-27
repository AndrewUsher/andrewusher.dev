---
date: 2022-05-10
liveProjectLink: https://qr-gen-murex.vercel.app/
slug: 'qrgen'
summary: Turn a web address into a QR code you can scan with a phone.
title: QRGen
mainImage:
  src: ./images/qr-gen/qrgen.png
  alt: QRGen displaying a QR code for andrewusher.dev beneath the URL field
---

## Moving a link from a laptop to a phone

I built QRGen to make it easier to open a desktop URL on a second device. Paste `https://andrewusher.dev` into the field and choose **Generate QR Code**. The code appears below the address so you can check the destination before scanning.

I put the encoder behind a SvelteKit endpoint. The form posts the URL as JSON to `/generate-qr-code`, where the `qrcode` library turns it into an image data URL. The page can use that string directly as the image source.

That saves a separate request for the image and avoids storing a file for each code. The tradeoff is that the entered address goes to the server, so I’d use this tool for public links.
