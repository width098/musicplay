<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { usePlayerStore } from '@/stores/player'
import AppSidebar from '@/components/AppSidebar.vue'
import AppTopbar from '@/components/AppTopbar.vue'
import PlayerBar from '@/components/PlayerBar.vue'
import QueuePanel from '@/components/QueuePanel.vue'
import LyricsPanel from '@/components/LyricsPanel.vue'

const player = usePlayerStore()

function isTyping(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable
}

function onKeydown(event: KeyboardEvent) {
  if (isTyping(event.target)) return

  switch (event.code) {
    case 'Space':
      event.preventDefault()
      if (player.currentTrack) player.togglePlay()
      break
    case 'ArrowRight':
      event.preventDefault()
      player.seek(player.currentTime + 5)
      break
    case 'ArrowLeft':
      event.preventDefault()
      player.seek(player.currentTime - 5)
      break
    case 'ArrowUp':
      event.preventDefault()
      player.setVolume(player.volume + 0.05)
      break
    case 'ArrowDown':
      event.preventDefault()
      player.setVolume(player.volume - 0.05)
      break
    case 'KeyN':
      player.next()
      break
    case 'KeyB':
      player.prev()
      break
    case 'KeyL':
      player.lyricsOpen = !player.lyricsOpen
      if (player.lyricsOpen) player.queueOpen = false
      break
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="app-shell">
    <AppSidebar class="sidebar" />
    <div class="main">
      <AppTopbar />
      <main class="page">
        <RouterView v-slot="{ Component, route }">
          <Transition name="page-fade" mode="out-in">
            <component :is="Component" :key="route.path" />
          </Transition>
        </RouterView>
      </main>
    </div>

    <PlayerBar />
    <QueuePanel />
    <LyricsPanel />

    <Transition name="toast">
      <div v-if="player.message" class="toast">{{ player.message }}</div>
    </Transition>
  </div>
</template>

<style scoped>
.app-shell {
  display: grid;
  grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr) var(--player-height);
  height: 100vh;
  width: 100%;
}

.sidebar {
  grid-column: 1;
  grid-row: 1;
  min-height: 0;
}

.main {
  grid-column: 2;
  grid-row: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}

.page {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 32px 28px;
  scroll-behavior: smooth;
}

@media (max-width: 1080px) {
  .page {
    padding: 0 22px 22px;
  }
}
</style>
