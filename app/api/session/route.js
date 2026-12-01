import { apiError, browserSession, publicRoom, restoreBrowserSession } from "../../../lib/multiplayer.js";

export const runtime = "nodejs";

export async function GET(request) {
  try {
    const session = await browserSession(request);
    if (!session) return Response.json({ room: null, playerId: null });
    const gameId = new URL(request.url).searchParams.get("game");
    const restored = await restoreBrowserSession(request, gameId);
    if (!restored) return Response.json({ room: null, playerId: null });
    return Response.json({
      room: publicRoom(restored.room),
      gameId: restored.room._id,
      playerId: restored.member.id,
      role: "player",
    });
  } catch (error) {
    return apiError(error);
  }
}
