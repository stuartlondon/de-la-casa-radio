# De La Casa Radio

A minimal, two-page Astro website for De La Casa Radio.

The supplied `dlc-tp-01.png` logo leads the site. Every page uses the dark gold-to-chocolate gradient and subtle glitter texture, with a mobile-first layout.

## Pages

- **Home** — Live & Latest cards for Mixcloud Live and the latest DJ mix.
- **Contact** — an enquiry form delivered to `stuart@1976.london` through FormSubmit.

The floating controls link to the private GitHub repository on the left and Mixcloud, Instagram, and email on the right. The Contact/Home button switches based on the current page. Existing `/videos/` and `/media/` URLs redirect to `/`.

Brixton Radio and Hub Studio appear beneath the main panel on both pages. Two additional partner-link placeholders are visible until their destinations are supplied.

The local test mix is served only by the development server from the ignored `Music-for-testing/` folder. Playback and download controls are visible but disabled in production until public audio hosting is chosen. The Live card links to Mixcloud Live; the site does not yet host a live stream.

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
  components/PartnerLinks.astro
  layouts/SiteLayout.astro
  pages/
    index.astro
    contact.astro
  styles/global.css
```
