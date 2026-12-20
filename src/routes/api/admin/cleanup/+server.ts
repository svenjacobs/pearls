import { json } from '@sveltejs/kit'

import { logger } from '#lib/server/logger.ts'
import { publishGameEvent } from '#lib/server/pubsub.ts'
import { cleanupRepository } from '#lib/server/repository/cleanup.ts'
import * as env from '$app/env/private'

import type { RequestHandler } from './$types'

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1_000

export const POST: RequestHandler = async ({ request }) => {
  logger.info('Cleanup requested')

  if (!env.CLEANUP_SECRET) {
    return new Response('Cleanup not configured', { status: 503 })
  }

  const auth = request.headers.get('Authorization')
  const token = auth?.startsWith('Bearer ') ? auth.slice(7) : null
  if (!token || token !== env.CLEANUP_SECRET) {
    return new Response('Unauthorized', { status: 401 })
  }

  const staleAfterMs = env.CLEANUP_STALE_GAME_DAYS
    ? Number(env.CLEANUP_STALE_GAME_DAYS) * 24 * 60 * 60 * 1_000
    : SEVEN_DAYS_MS

  const start = Date.now()
  const [games, sessions] = await Promise.all([
    cleanupRepository.deleteStaleGames(staleAfterMs),
    cleanupRepository.deleteOrphanedSessions(),
  ])

  const durationMs = Date.now() - start
  logger.info({ games, sessions, durationMs }, 'Cleanup completed')

  if (games.deleted > 0) {
    // Notify status SSE clients that active game counts have changed. The game
    // ID is a synthetic sentinel — the global hook ignores it and notifies all
    // connected status listeners.
    await publishGameEvent('cleanup', { event: 'refresh' })
  }

  return json({ games, sessions, durationMs })
}
