<script lang="ts">
  import { debounce } from 'es-toolkit'

  import CloseButton from '#lib/components/CloseButton.svelte'
  import Footer from '#lib/components/Footer.svelte'
  import ReconnectingBanner from '#lib/components/ReconnectingBanner.svelte'
  import * as m from '#lib/paraglide/messages.js'
  import { connectSse } from '#lib/sse.ts'
  import { invalidateAll } from '$app/navigation'

  import type { PageData } from './$types'
  import StatCard from './StatCard.svelte'

  let { data }: { data: PageData } = $props()

  // Collapse bursts of refresh events into a single refetch.
  const refresh = debounce(() => void invalidateAll(), 80, { edges: ['leading', 'trailing'] })

  let connected = $state(true)

  $effect(() =>
    connectSse('/api/status/events', {
      onRefresh: refresh,
      onConnectionChange: (c) => (connected = c),
    }),
  )
</script>

<svelte:head>
  <title>Pearls — {m.status_title()}</title>
</svelte:head>

<ReconnectingBanner show={!connected} />

<div class="flex min-h-svh flex-col">
  <main class="relative flex flex-1 flex-col items-center justify-center gap-6 p-6 py-10">
    <div class="absolute top-6 right-6">
      <CloseButton />
    </div>

    <div class="flex flex-wrap justify-center gap-6">
      <StatCard
        value={data.stats.activeGames}
        label={data.stats.activeGames === 1 ? m.status_active_game() : m.status_active_games()}
      />
      <StatCard
        value={data.stats.activeHumanPlayers}
        label={data.stats.activeHumanPlayers === 1
          ? m.status_active_player()
          : m.status_active_players()}
      />
    </div>
  </main>

  <Footer />
</div>
