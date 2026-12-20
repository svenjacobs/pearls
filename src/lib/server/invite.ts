import * as env from '$app/env/private'

export const inviteUrl = (inviteCode: string): string => `${env.ORIGIN}/join/${inviteCode}`
