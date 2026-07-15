# Playlist From a Book

Turn pages into tracks. Paste a book title or excerpt and get a curated playlist that matches the vibe, scenes, characters, and mood of the book.

![Reading Room Vibes](https://img.shields.io/badge/vibes-cozy%20bookshelf-amber)

## Features

- **Pre-built playlists** for 5 popular books (no API key needed):
  - The Great Gatsby
  - 1984
  - Pride and Prejudice
  - The Hobbit
  - Norwegian Wood (Murakami)
- **Custom playlists** for any book using the Claude API
- **Spotify search links** for every track - one click to find the song
- **Track explanations** connecting each song choice back to the book
- **Reading-room UI** - warm amber tones, serif headings, cozy library feel

## Getting Started

No build tools, no npm install, no framework dependencies. Just open it:

```bash
# option 1: just double-click index.html

# option 2: use a local server (avoids CORS issues with the API)
python3 -m http.server 8000
# then open http://localhost:8000
```

## Using Without an API Key

The 5 pre-built example playlists work immediately with no setup. Click any of the "quick pick" buttons or type a book title that matches one of the examples.

## Using With the Claude API

To generate playlists for any book:

1. Get an API key from [console.anthropic.com](https://console.anthropic.com/)
2. Click the "Settings" button in the app
3. Paste your key (it's stored in localStorage, never sent anywhere except the Anthropic API)
4. Type any book title or paste an excerpt and hit generate

**Note:** When using the API directly from a browser, the app includes the `anthropic-dangerous-direct-browser-access` header. For production use, you'd want to proxy API calls through a backend.

## Tech Stack

- Vanilla HTML/CSS/JS - no frameworks, no build step
- Google Fonts (Playfair Display + Inter)
- Claude API (claude-sonnet-4-20250514) for custom playlists
- Spotify search URLs for track discovery

## File Structure

```
playlist-from-book/
  index.html    - page structure
  styles.css    - reading-room theme, responsive layout
  app.js        - playlist data, API integration, rendering
  README.md     - you are here
```

## Design Decisions

- **Warm color palette**: Dark wood backgrounds (#1a1410), amber accents (#d4a056), cream text. Feels like reading by lamplight.
- **Serif headings**: Playfair Display for that literary quality.
- **No framework**: This is a portfolio piece that should work forever without maintenance. No node_modules to rot.
- **Pre-built examples**: Lets people experience the app instantly without setup friction.
- **Spotify links over embeds**: Search URLs work without any Spotify API integration and let users choose their own platform.

## License

MIT
