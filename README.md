# Hanoch & Flemy — Wedding Invitation Website

A responsive, single-page wedding invitation inspired by the reference site, populated from the invitation PDF.

## Preview locally
Open `index.html` in a browser. For best results, run a local server:
- Python: `python3 -m http.server 8000`
- Visit `http://localhost:8000`

## Add background music
Place a music file you have permission to use at:
`assets/wedding-music.mp3`
The music control starts playback only after a visitor taps it (browser autoplay restrictions).

## Personalisation
- Update names, family details, venue and timings in `index.html`.
- Update the wedding date/time in `script.js` if it changes.
- Replace the Google Maps search URL in `index.html` with a verified venue pin/share link if available.
- Add couple photographs in a new section if desired.

## Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder.
2. In Vercel, choose **Add New → Project**, import the repository.
3. Framework preset: **Other**; build command and output directory can remain blank/default for this static site.
4. Deploy. No environment variables are required.


## Background music autoplay
The page attempts to start `assets/wedding-music.mp3` when it loads. Modern browsers and mobile devices often block audible autoplay until the visitor interacts with the page. If blocked, playback starts on the visitor's first tap/click/key press (including the invitation-opening button). Add your licensed MP3 file at `assets/wedding-music.mp3`; autoplay cannot work until that file is supplied.
