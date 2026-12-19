# Personal Photography Portfolio

A responsive, cinematic photography portfolio built with plain HTML, CSS and JavaScript. The visual direction is inspired by the reference site's dark editorial style, oversized serif headlines, featured imagery, portfolio categories and studio/contact sections. It does not copy the reference site's code or assets.

## Run locally

1. Extract the ZIP.
2. Open `index.html` in a modern browser. For best results, use a local static server (for example, VS Code Live Server).
3. Click **ADMIN LOGIN** in the header.
4. Demo password: `studio123`.
5. Upload JPG, PNG or WEBP photographs, choose a category and add them to the gallery.

## Included personal photo

`assets/mountain-viewpoint-portrait.png` is a previously uploaded mountain-viewpoint portrait from your photo library. It is used in the hero and starter gallery.

## Upload and security notes

- Uploaded photos are stored in IndexedDB in the current browser profile on the current device.
- They remain after a normal page refresh, but they are not synced to another device and are not uploaded to a web server.
- The demo password is visible in `app.js`. A front-end-only password check is not secure and must not be used to protect private production content.
- For a public production website with real admin authentication and shared permanent image storage, connect a backend/API and server-side authentication, plus object storage (or a managed image service).

## Customize

- Change `DEMO_ADMIN_PASSWORD` in `app.js` for local demonstration only.
- Replace the sample email `hello@example.com` in `index.html`.
- Edit the About and introduction copy in `index.html`.
- Add more photos through the admin panel, or place additional images in `assets/` and add them to the starter data in `app.js`.
