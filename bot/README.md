# Oxaam Discord bot service

This service runs the Discord bot and exposes read-only health/status endpoints for the website.

## Required environment variables

- `DISCORD_BOT_TOKEN` — add privately in your hosting provider's environment/secrets settings. Never commit it to GitHub.
- `PORT` — optional; the host normally supplies this.

## Run locally

```sh
npm install
DISCORD_BOT_TOKEN=your_token npm start
```

## Endpoints

- `GET /api/health` — service health
- `GET /api/status` — bot online state and connected server count

## Hosting note

GitHub Pages only hosts the static website; it cannot keep a Discord bot process running. Deploy the `bot` directory as a Node.js web service on an always-on host, then configure `DISCORD_BOT_TOKEN` as a private environment variable there. Do not put the token in `index.html`, GitHub Actions logs, or any committed file.
