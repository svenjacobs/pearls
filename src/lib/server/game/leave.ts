import type { Cookies } from '@sveltejs/kit'

import { handlePlayerLeave } from '#lib/server/game/turn-flow.ts'
import type { Game, GameSession } from '#lib/server/repository/types.ts'
import { removeSession } from '#lib/server/session/session.ts'

export const leaveGameSession = async (
  cookies: Cookies,
  session: GameSession,
  game: Game | null,
): Promise<void> => {
  if (game?.status === 'playing') {
    await handlePlayerLeave(game.id, session.playerId)
  }
  removeSession(cookies, session.id)
}
