import * as env from '$app/env/private'

import type { LayoutServerLoad } from './$types'

export const load: LayoutServerLoad = () => ({
  vapidPublicKey: env.VAPID_PUBLIC_KEY ?? null,
})
