# LiveKit Token Server (Vercel)

A tiny serverless endpoint to mint LiveKit access tokens. Use this from your web/mobile clients without exposing your LiveKit API secret.

Endpoint

- GET /api/token?room=<room>&identity=<name>
- Response: { token }

Environment variables (set in Vercel)

- LIVEKIT_API_KEY
- LIVEKIT_API_SECRET
- LIVEKIT_URL (optional; clients typically know your URL, but you can return it too)

Deploy steps

1. cd token-server-vercel
2. npm install
3. Create a new Vercel project (via Vercel CLI or dashboard) pointing to this folder.
4. In Vercel dashboard → Project Settings → Environment Variables, add:
   - LIVEKIT_API_KEY
   - LIVEKIT_API_SECRET
   - (optional) LIVEKIT_URL
5. Deploy. Your endpoint will be:
   - https://<your-vercel-app>.vercel.app/api/token

Usage example

- Client calls:
  - https://<your-vercel-app>.vercel.app/api/token?room=test-room&identity=alice
- Use the returned JWT to join LiveKit.

Security

- Never expose your API secret client-side. Keep it only in Vercel env vars.
- Consider adding your own auth before minting tokens.
