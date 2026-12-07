<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { usePlayerStore } from '@/stores/player'
import { tracks } from '@/data/tracks'
import { formatTime } from '@/utils/format'
import CoverArt from './CoverArt.vue'
import RangeSlider from './RangeSlider.vue'

const player = usePlayerStore()

const previewTime = ref<number | null>(null)

const displayTime = computed(() => previewTime.value ?? player.currentTime)
const canSeek = computed(() => !!player.currentTrack && player.duration > 0)

watch(
  () => player.currentTrack?.id,
  () => {
    previewTime.value = null
  }
)

function onPreview(value: number) {
  previewTime.value = value
}

function onSeek(value: number) {
  player.seek(value)
  previewTime.value = null
}

function handlePlay() {
  if (player.currentTrack) {
    player.togglePlay()
    return
  }
  player.playQueue(tracks, 0)
}

function toggleQueue() {
  player.queueOpen = !player.queueOpen
  if (player.queueOpen) player.lyricsOpen = false
}

function toggleLyrics() {
  player.lyricsOpen = !player.lyricsOpen
  if (player.lyricsOpen) player.queueOpen = false
}

const volumeIcon = computed(() => {
  if (player.muted || player.volume === 0) return 'mute'
  return player.volume < 0.45 ? 'low' : 'high'
})
</script>

<template>
  <footer class="player-bar">
    <div class="now-playing" :class="{ empty: !player.currentTrack }">
      <CoverArt
        v-if="player.currentTrack"
        :cover="player.currentTrack.cover"
        :title="player.currentTrack.title"
        :rounded="12"
        class="np-cover"
      />
      <div v-else class="np-cover placeholder">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="2.4" />
        </svg>
      </div>
      <div class="np-meta">
        <strong :title="player.currentTrack?.title">{{ player.currentTrack?.title ?? '还没有在播放' }}</strong>
        <span>{{ player.currentTrack ? `${player.currentTrack.artist} · ${player.currentTrack.album}` : '挑一首歌开始今天' }}</span>
      </div>
      <button
        v-if="player.currentTrack"
        class="icon-button like-btn"
        :class="{ liked: player.isLiked }"
        title="喜欢"
        @click="player.toggleLikeCurrent()"
      >
        <svg viewBox="0 0 24 24" :fill="player.isLiked ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.7">
          <path d="M20.4 5.9a5 5 0 0 0-7-.1L12 7.2l-1.4-1.4a5 5 0 0 0-7 7.1L12 21l8.4-8.1a5 5 0 0 0 0-7z" />
        </svg>
      </button>
    </div>

    <div class="center">
      <div class="controls">
        <button class="icon-button mode-btn" :class="{ 'is-active': player.mode !== 'sequence' }" :title="player.modeLabel[player.mode]" @click="player.cycleMode()">
          <svg v-if="player.mode === 'shuffle'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
            <path d="M16 3h5v5M4 20l17-17M21 16v5h-5M15 15l6 6M4 4l5 5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
            <path d="M17 2l4 4-4 4" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M3 11V9a3 3 0 0 1 3-3h14M7 22l-4-4 4-4" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M21 13v2a3 3 0 0 1-3 3H4" stroke-linecap="round" stroke-linejoin="round" />
            <text v-if="player.mode === 'single'" x="12" y="15.6" font-size="7" fill="currentColor" stroke="none" text-anchor="middle">1</text>
          </svg>
        </button>
        <button class="icon-button skip" title="上一首" @click="player.prev()">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 5h2.2v14H7zM19 5.6v12.8L9.4 12z" />
          </svg>
        </button>
        <button class="play-btn" :class="{ loading: player.isLoading }" :title="player.isPlaying ? '暂停' : '播放'" @click="handlePlay">
          <span v-if="player.isLoading" class="spinner" />
          <svg v-else-if="player.isPlaying" viewBox="0 0 24 24" fill="currentColor">
            <rect x="7" y="5" width="3.6" height="14" rx="1.2" />
            <rect x="13.4" y="5" width="3.6" height="14" rx="1.2" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5.4v13.2L19 12z" />
          </svg>
        </button>
        <button class="icon-button skip" title="下一首" @click="player.next()">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.8 5H17v14h-2.2zM5 5.6v12.8L14.6 12z" />
          </svg>
        </button>
        <button class="icon-button queue-btn" :class="{ 'is-active': player.queueOpen }" title="播放列表" @click="toggleQueue">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
            <path d="M4 7h10M4 12h10M4 17h6" stroke-linecap="round" />
            <path d="M17 10v7.2a2.3 2.3 0 1 1-2-2.3" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>

      <div class="progress-row">
        <span class="time">{{ formatTime(displayTime) }}</span>
        <RangeSlider
          class="progress"
          :model-value="player.currentTime"
          :max="player.duration || 1"
          :disabled="!canSeek"
          @preview="onPreview"
          @change="onSeek"
        />
        <span class="time">{{ formatTime(player.duration) }}</span>
      </div>
    </div>

    <div class="side">
      <button class="lyric-btn" :class="{ 'is-active': player.lyricsOpen }" :disabled="!player.currentTrack" @click="toggleLyrics">
        词
      </button>
      <button class="icon-button" :title="player.muted ? '取消静音' : '静音'" @click="player.toggleMute()">
        <svg v-if="volumeIcon === 'mute'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
          <path d="M11 5L6.5 9H3v6h3.5L11 19z" stroke-linejoin="round" />
          <path d="M16 9l5 6M21 9l-5 6" stroke-linecap="round" />
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
          <path d="M11 5L6.5 9H3v6h3.5L11 19z" stroke-linejoin="round" />
          <path v-if="volumeIcon === 'high'" d="M15 8.5a5 5 0 0 1 0 7M17.5 6a8.5 8.5 0 0 1 0 12" stroke-linecap="round" />
          <path v-else d="M15 9.5a3.5 3.5 0 0 1 0 5" stroke-linecap="round" />
        </svg>
      </button>
      <RangeSlider
        class="volume"
        :model-value="player.muted ? 0 : player.volume"
        :max="1"
        thin
        @update:model-value="player.setVolume($event)"
      />
    </div>
  </footer>
</template>

<style scoped>
.player-bar {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: minmax(220px, 1fr) minmax(380px, 1.5fr) minmax(180px, 0.9fr);
  align-items: center;
  gap: 20px;
  height: var(--player-height);
  padding: 0 24px;
  border-top: 1px solid var(--line);
  background: rgba(12, 12, 18, 0.82);
  backdrop-filter: blur(26px);
  box-shadow: 0 -18px 40px rgba(0, 0, 0, 0.32);
  z-index: 50;
}

/* 左：当前歌曲 */
.now-playing {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.np-cover {
  width: 56px;
  flex: none;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
}

.placeholder {
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: 12px;
  color: var(--text-3);
  background: rgba(255, 255, 255, 0.05);
}

.placeholder svg {
  width: 24px;
  height: 24px;
}

.np-meta {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.np-meta strong {
  font-size: 14px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.np-meta span {
  font-size: 12px;
  color: var(--text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.like-btn {
  flex: none;
}

.like-btn svg {
  width: 18px;
  height: 18px;
}

.like-btn.liked {
  color: #fb7185;
}

/* 中：控制 + 进度 */
.center {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.controls {
  display: flex;
  align-items: center;
  gap: 14px;
}

.skip svg {
  width: 20px;
  height: 20px;
}

.mode-btn svg,
.queue-btn svg {
  width: 18px;
  height: 18px;
}

.play-btn {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  color: #17121f;
  background: #fff;
  box-shadow: 0 8px 24px rgba(255, 255, 255, 0.18);
  transition: transform 0.16s ease, box-shadow 0.16s ease;
}

.play-btn:hover {
  transform: scale(1.06);
  box-shadow: 0 10px 28px rgba(255, 255, 255, 0.28);
}

.play-btn:active {
  transform: scale(0.97);
}

.play-btn svg {
  width: 22px;
  height: 22px;
}

.spinner {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid rgba(23, 18, 31, 0.25);
  border-top-color: #17121f;
  animation: rotate 0.7s linear infinite;
}

@keyframes rotate {
  to {
    transform: rotate(360deg);
  }
}

.progress-row {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  max-width: 560px;
}

.time {
  width: 42px;
  font-size: 11px;
  color: var(--text-3);
  font-variant-numeric: tabular-nums;
  text-align: center;
}

/* 右：歌词 + 音量 */
.side {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}

.lyric-btn {
  height: 26px;
  padding: 0 10px;
  border-radius: 8px;
  font-size: 12px;
  letter-spacing: 1px;
  color: var(--text-2);
  border: 1px solid var(--line);
  transition: all 0.18s ease;
}

.lyric-btn:hover:not(:disabled) {
  color: var(--text);
  border-color: var(--line-strong);
}

.lyric-btn.is-active {
  color: var(--accent);
  border-color: rgba(167, 139, 250, 0.5);
  background: var(--accent-soft);
}

.lyric-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.volume {
  width: 92px;
}

@media (max-width: 1180px) {
  .volume {
    width: 60px;
  }

  .player-bar {
    grid-template-columns: minmax(180px, 0.9fr) minmax(340px, 1.4fr) auto;
  }
}

@media (max-width: 900px) {
  .volume,
  .side .icon-button {
    display: none;
  }
}
</style>
