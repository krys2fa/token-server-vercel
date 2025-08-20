// Minimal LiveKit token endpoint for Vercel Serverless Functions
// Usage: GET /api/token?room=<room>&identity=<name>
// Env (set in Vercel): LIVEKIT_URL (optional), LIVEKIT_API_KEY, LIVEKIT_API_SECRET

import jwt from "jsonwebtoken";

export default async function handler(req, res) {
  // Basic CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") return res.status(200).end();

  try {
    const { room, identity } = req.query;

    if (!process.env.LIVEKIT_API_KEY || !process.env.LIVEKIT_API_SECRET) {
      return res.status(500).json({ error: "Server not configured: missing LIVEKIT_API_KEY/SECRET" });
    }
    if (!room || !identity) {
      return res.status(400).json({ error: "Missing room or identity" });
    }

    const now = Math.floor(Date.now() / 1000);
    const payload = {
      iss: process.env.LIVEKIT_API_KEY,
      sub: String(identity),
      nbf: now,
      exp: now + 60 * 60, // 1 hour
      video: {
        room: String(room),
        roomJoin: true,
        canPublish: true,
        canPublishData: true,
        canSubscribe: true,
      },
    };
    const token = jwt.sign(payload, process.env.LIVEKIT_API_SECRET, {
      algorithm: "HS256",
      header: { typ: "JWT", alg: "HS256" },
    });
    return res.status(200).json({ token });
  } catch (e) {
    return res.status(500).json({ error: "Failed to mint token" });
  }
}
