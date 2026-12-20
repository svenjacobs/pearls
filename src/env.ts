import { defineEnvVars } from '@sveltejs/kit/env'

// Route analysis runs without deployment settings. Server init rejects empty values at startup.
const runtimeRequired = { schema: (value: string | undefined) => value ?? '' }
const optional = { schema: (value: string | undefined) => value }

export const variables = defineEnvVars({
  ORIGIN: runtimeRequired,
  REDIS_URL: runtimeRequired,
  CLEANUP_SECRET: optional,
  CLEANUP_STALE_GAME_DAYS: optional,
  PUSH_INACTIVITY_SECONDS: optional,
  VAPID_PRIVATE_KEY: optional,
  VAPID_PUBLIC_KEY: optional,
  VAPID_SUBJECT: optional,
})
