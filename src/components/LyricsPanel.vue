<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { usePlayerStore } from '@/stores/player'
import { parseLrc } from '@/utils/format'
import CoverArt from './CoverArt.vue'

const player = usePlayerStore()
const scroller = ref<HTMLDivElement | null>(null)

const lines = computed(() => parseLrc(player.currentTrack?.lyrics))
const activeIndex = computed(() => {
  let index = -1
  lines.value.forEach((line, i) => {
    if (player.currentTime + 0.15 >= line.time) index = i
  })
  return index
})

watch(activeIndex, async (index) => {
  if (!player.lyricsOpen || index < 0) return
  await nextTick()
  const container = scroller.value
  const el = container?.querySelector<HTMLElement>(`[data-line="${index}"]`)
  if (!container || !el) return
  container.scrollTo({
    top: el.offsetTop - container.clientHeight / 2 + el.clientHeight / 2,
    behavior: 'smooth'
  })
})
</script>

<template>
  <Transition name="panel">
    <section v-if="player.lyricsOpen" class="floating-panel lyrics-panel">
      <header class="panel-head">
        <div class="panel-title">
          <span>正在播放</span>
          <strong>{{ player.currentTrack?.title ?? '未播放' }}</strong>
          <small>{{ player.currentTrack?.artist ?? '—' }}</small>
        </div>
        <button class="icon-button" title="关闭" @click="player.lyricsOpen = false">×</button>
      </header>

      <div v-if="player.currentTrack" class="panel-cover">
        <CoverArt :cover="player.currentTrack.cover" :title="player.currentTrack.title" :rounded="18" />
      </div>

      <div ref="scroller" class="lyric-body">
        <template v-if="lines.length">
          <p
            v-for="(line, index) in lines"
            :key="`${line.time}-${index}`"
            class="lyric-line"
            :class="{ active: index === activeIndex, passed: index < activeIndex }"
            :data-line="index"
            @click="player.seek(line.time)"
          >
            {{ line.text }}
          </p>
        </template>
        <div v-else class="no-lyric">
          <span>纯音乐</span>
          <p>请戴上耳机，把世界调成静音</p>
        </div>
      </div>
    </section>
  </Transition>
</template>

<style scoped>
.lyrics-panel {
  display: flex;
  flex-direction: column;
  width: 380px;
  max-height: min(620px, calc(100vh - var(--player-height) - 40px));
  padding: 20px;
  overflow: hidden;
}

.panel-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.panel-title {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.panel-title span {
  font-size: 10px;
  letter-spacing: 2px;
  color: var(--text-3);
  text-transform: uppercase;
}

.panel-title strong {
  font-size: 17px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.panel-title small {
  font-size: 12px;
  color: var(--text-3);
}

.panel-cover {
  width: 96px;
  margin: 16px auto 4px;
}

.panel-cover :deep(.cover-art) {
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
}

.lyric-body {
  flex: 1;
  min-height: 120px;
  margin-top: 12px;
  padding: 24px 8px;
  overflow-y: auto;
  mask-image: linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%);
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%);
}

.lyric-body::-webkit-scrollbar {
  width: 4px;
}

.lyric-line {
  padding: 9px 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-3);
  cursor: pointer;
  transition: color 0.25s ease, transform 0.25s ease;
  transform-origin: left center;
}

.lyric-line:hover {
  color: var(--text-2);
}

.lyric-line.passed {
  color: rgba(163, 163, 184, 0.55);
}

.lyric-line.active {
  color: var(--accent);
  font-weight: 600;
  transform: scale(1.04);
  text-shadow: 0 0 24px rgba(167, 139, 250, 0.35);
}

.no-lyric {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px 0;
  color: var(--text-3);
}

.no-lyric span {
  font-size: 14px;
  color: var(--text-2);
}

.no-lyric p {
  font-size: 12px;
}
</style>
