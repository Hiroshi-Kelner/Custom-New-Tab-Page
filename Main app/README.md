# HK's New Tab Page

A customizable Chrome/Edge extension that replaces the new-tab page with a live clock, date, rotating quotes, optional weather, and configurable background media.

## Features

- 12-hour or 24-hour clock with optional seconds
- Automatic device timezone or a manually selected timezone
- Local image or video backgrounds
- Folder cycling and sequential or random background order
- Adjustable overlay darkness
- Rotating, refresh-only, or custom quotes
- Optional weather widget powered by Open-Meteo
- Settings saved locally in the browser

## Install for Development

1. Clone or download this repository.
2. Open `chrome://extensions` in Chrome or `edge://extensions` in Edge.
3. Enable **Developer mode**.
4. Choose **Load unpacked**.
5. Select the `Main app` directory.
6. Open a new tab to use the extension.

## Project Structure

- `Main app/New Tab Page.html` - New-tab page layout and styles
- `Main app/new-tab.js` - Clock, settings, media, quotes, and weather behavior
- `Main app/manifest.json` - Chrome extension manifest
- `Main app/icon.png` - Extension icon
- `Privacy Policy/index.html` - Public privacy policy
- `static/` - Static font files

## License

The Google Sans font files are distributed under the SIL Open Font License; see `Main app/OFL.txt`.
This app is distributed under MIT license.

