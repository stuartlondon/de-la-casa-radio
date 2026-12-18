# De La Casa Radio

A minimal, four-page Astro website for De La Casa Radio.

The supplied `dlc-small-transparent.png` logo is used for the homepage lettering. The deep blue from the logo is the site-wide base colour; the Live & Latest page has its own dark gold-to-chocolate theme.

## Pages

- **Home** — station introduction and links to Mixcloud and today's line-up.
- **Media** — current Mixcloud access, live-stream research, and a development-only Beelink audio playback/download test.
- **Videos** — a mobile-first live-stream information card and latest mix artwork, with local-only test audio playback.
- **Contact** — an enquiry form delivered to `stuart@1976.london` through FormSubmit.

The Mixcloud and Instagram destinations are the existing links from the site preview. The local test mix is served only by the development server from the ignored `Music-for-testing/` folder; it is not included in production builds. The Videos page keeps the playback and download controls visible in production but disabled until public audio hosting is chosen. The Live card links out to Mixcloud Live; the site does not yet host a live stream.

To enable the private local audio test on a fresh checkout, create `Music-for-testing/` and place these files in it:

```text
Stuart London - House - DLC4.mp3
Stuart London - House - DLC4.jpg
```

That folder is intentionally Git-ignored. The MP3 is served only by Astro's local development server; it is not part of the production site or deployment ZIP.

## Run locally

Requires Node.js `>=22.12.0`.

```sh
npm install
npm run dev
```

For testing on other devices on your trusted home network, stop the local server with `Ctrl+C`, then run:

```sh
npm run dev -- --host 0.0.0.0
```

Use the Network URL printed by Astro on your Beelink. This exposes the development server to the network while it is running; stop it with `Ctrl+C` when testing is finished. Do not use this command on a public or untrusted network.

Check a production build:

```sh
npm run build
npm run preview
```

For cPanel deployment, create an archive of the **contents** of `dist/` so `index.html` is at the archive root:

```sh
(cd dist && zip -r -FS ../DeLaCaSa-Radio-site.zip . -x '._*' '*/._*')
```

Upload `DeLaCaSa-Radio-site.zip` to the `dlc.1976.london` document root and extract it there. The archive contains only the static website; the development-only DJ mix is not included.

## Contact form

The form posts to FormSubmit and redirects to `https://dlc.1976.london/contact/?sent=1` after submission. FormSubmit may require confirming the recipient address the first time its endpoint is used. Change the `_next` URL in `src/pages/contact.astro` if the site will use a different production domain.

## Project structure

```text
public/images/          Station artwork and latest-mix cover
src/
  layouts/SiteLayout.astro
  pages/
    index.astro
    media.astro
    videos.astro
    contact.astro
  styles/global.css
```
