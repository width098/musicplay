<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Playlist } from '@/types/music'
import { usePlayerStore } from '@/stores/player'
import { getTrackById } from '@/data/tracks'
import CoverArt from './CoverArt.vue'

const props = defineProps<{ playlist: Playlist }>()

const player = usePlayerStore()
const router = useRouter()

const playlistTracks = computed(() =>
  props.playlist.trackIds.map((id) => getTrackById(id)).filter((track) => !!track)
)

const totalMinutes = computed(() => {
  const seconds = playlistTracks.value.reduce((sum, track) => sum + track.duration, 0)
  return Math.max(1, Math.round(seconds / 60))
})

function open() {
  void router.push(`/playlist/${props.playlist.id}`)
}

function playAll() {
  if (!playlistTracks.value.length) return
  player.playQueue(playlistTracks.value, 0)
}
</script>

<template>
  <div class="card" @click="open">
    <div class="cover-wrap">
      <CoverArt :cover="playlist.cover" :title="playlist.name" :rounded="16" class="card-cover" />
      <button class="play-fab" title="播放" @click.stop="playAll">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.4v13.2L19 12z" /></svg>
      </button>
      <span class="count-chip">{{ playlist.trackIds.length }} 首</span>
    </div>
    <div class="card-meta">
      <strong>{{ playlist.name }}</strong>
      <p>{{ playlist.desc }}</p>
      <span class="minutes">{{ totalMinutes }} 分钟</span>
    </div>
  </div>
</template>

<style scoped>
.card {
  cursor: pointer;
  padding: 10px;
  border-radius: 18px;
  border: 1px solid transparent;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.012));
  transition: transform 0.22s ease, border-color 0.22s ease, background 0.22s ease;
}

.card:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 255, 255, 0.12);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.02));
}

.cover-wrap {
  position: relative;
}

.card-cover {
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.35);
}

.play-fab {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  color: #17121f;
  background: #fff;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45);
  opacity: 0;
  transform: translateY(8px) scale(0.9);
  transition: all 0.22s ease;
}

.play-fab svg {
  width: 20px;
  height: 20px;
}

.card:hover .play-fab {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.play-fab:hover {
  transform: scale(1.08);
}

.count-chip {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.86);
  background: rgba(10, 10, 16, 0.5);
  backdrop-filter: blur(8px);
  opacity: 0;
  transition: opacity 0.2s ease;
}

.card:hover .count-chip {
  opacity: 1;
}

.card-meta {
  padding: 12px 4px 4px;
}

.card-meta strong {
  display: block;
  font-size: 14px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-meta p {
  margin-top: 6px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--text-3);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 36px;
}

.minutes {
  display: inline-block;
  margin-top: 8px;
  font-size: 11px;
  color: var(--text-3);
}
</style>
