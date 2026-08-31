# Game Nation Pro server

This is the V1.0 real-time backend foundation.

- `GET /api/health`
- `POST /api/rooms` with `{ "game": "battle" }`
- `GET /api/rooms/:code`
- WebSocket room join, presence, state broadcast and chat

Run with `npm install` then `npm run server`.

For production, put the server behind HTTPS/WSS and add authentication, persistent database storage, rate limiting and server-authoritative game validation before public launch.
