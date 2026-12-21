# De La Casa Radio

A minimal, three-page Astro website for De La Casa Radio.

## Homepage screenshot

![De La Casa Radio homepage](./screenshots/homepage.jpg)

The supplied `dlc-tp-01.png` logo leads the site. Home uses a dark gold-to-chocolate gradient, Videos uses a dark multicolor gallery gradient, and Contact has a blue-to-teal gradient. The site uses a mobile-first layout.

## Pages

- **Home** — Community artwork, a scalable animated SVG Mixcloud card, and an Instagram profile card.
- **Videos** — Live Streams gallery with two media panels.
- **Contact** — sign-up details for shows, live events, and the community, with an enquiry form delivered to `contact@dlc.london` through FormSubmit.

The floating controls link to the private GitHub repository on the left. Mixcloud and Instagram remain on the right, alongside page icons for Videos and Contact; each page's own icon becomes a Home icon. The legacy `/media/` URL redirects to `/`.

The shared controls show subtle labels on hover or keyboard focus; on touch screens, labels fade in near the bottom of the page. Each page includes canonical, Open Graph, and Twitter card metadata using the community image.

The Home Instagram card links directly to the DLC profile. Instagram blocks the public post embed in the current browser context; a live, automatically updating feed would require a Meta/Instagram API integration and its credentials.

Brixton Radio and Hub Studio appear beneath the main content on all pages. Two additional partner-link placeholders are visible until their destinations are supplied.

The local test mix is served only by the development server from the ignored `Music-for-testing/` folder. It is not included in production builds and is not currently shown on the Live Streams page. The site does not host a live radio stream; Mixcloud remains linked from the floating social controls.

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
public/images/          Station artwork and background texture
src/
  components/PartnerLinks.astro
  layouts/SiteLayout.astro
  pages/
    index.astro
    videos.astro
    contact.astro
  styles/global.css
```
