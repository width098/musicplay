<script setup lang="ts">
import type { Track } from '@/types/music'
import { usePlayerStore } from '@/stores/player'
import { formatTime } from '@/utils/format'
import CoverArt from './CoverArt.vue'

const props = withDefaults(
  defineProps<{
    tracks: Track[]
    showAlbum?: boolean
    showIndex?: boolean
  }>(),
  { showAlbum: true, showIndex: true }
)

const emit = defineEmits<{
  (e: 'play', track: Track, list: Track[]): void
}>()

const player = usePlayerStore()

function isActive(track: Track) {
  return player.currentTrack?.id === track.id
}

function play(track: Track) {
  emit('play', track, props.tracks)
}
</script>

<template>
  <div class="track-list" :class="{ 'with-album': showAlbum }">
    <div class="list-header">
      <span v-if="showIndex" class="col-index">#</span>
      <span class="col-title">标题</span>
      <span v-if="showAlbum" class="col-album">专辑</span>
      <span class="col-like" />
      <span class="col-duration">时长</span>
    </div>

    <button
      v-for="(track, index) in tracks"
      :key="track.id"
      class="track-row"
      :class="{ active: isActive(track) }"
      @click="play(track)"
    >
      <span class="col-index">
        <span class="index-num">{{ String(index + 1).padStart(2, '0') }}</span>
        <span class="index-play">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.4v13.2L19 12z" /></svg>
        </span>
        <span v-if="isActive(track)" class="bars" :class="{ paused: !player.isPlaying }">
          <i /><i /><i />
        </span>
      </span>

      <span class="col-title">
        <CoverArt :cover="track.cover" :title="track.title" :rounded="8" class="row-cover" />
        <span class="row-text">
          <span class="row-name">{{ track.title }}</span>
          <span class="row-artist">{{ track.artist }}</span>
        </span>
      </span>

      <span v-if="showAlbum" class="col-album">{{ track.album }}</span>

      <span class="col-like">
        <span
          class="like"
          :class="{ liked: player.likedIds.includes(track.id) }"
          title="喜欢"
          @click.stop="player.toggleLike(track)"
        >
          <svg viewBox="0 0 24 24" :fill="player.likedIds.includes(track.id) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.7">
            <path d="M20.4 5.9a5 5 0 0 0-7-.1L12 7.2l-1.4-1.4a5 5 0 0 0-7 7.1L12 21l8.4-8.1a5 5 0 0 0 0-7z" />
          </svg>
        </span>
      </span>

      <span class="col-duration">{{ formatTime(track.duration) }}</span>
    </button>

    <p v-if="!tracks.length" class="list-empty">这里还没有歌曲</p>
  </div>
</template>

<style scoped>
.track-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.list-header,
.track-row {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) 72px 64px;
  align-items: center;
  gap: 12px;
}

.track-list.with-album .list-header,
.track-list.with-album .track-row {
  grid-template-columns: 44px minmax(0, 1.4fr) minmax(0, 1fr) 72px 64px;
}

.list-header {
  padding: 0 12px 10px;
  font-size: 11px;
  letter-spacing: 1px;
  color: var(--text-3);
  border-bottom: 1px solid var(--line);
}

.track-row {
  width: 100%;
  padding: 8px 12px;
  border-radius: 10px;
  text-align: left;
  transition: background 0.16s ease;
}

.track-row:hover {
  background: rgba(255, 255, 255, 0.05);
}

.track-row.active {
  background: rgba(167, 139, 250, 0.1);
}

.col-index {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  font-size: 12px;
  color: var(--text-3);
  font-variant-numeric: tabular-nums;
}

.index-play {
  position: absolute;
  display: none;
  width: 14px;
  height: 14px;
  color: var(--text);
}

.index-play svg {
  width: 100%;
  height: 100%;
}

.track-row:hover .index-num {
  display: none;
}

.track-row:hover .index-play {
  display: inline-flex;
}

.track-row.active .index-num,
.track-row.active .index-play {
  display: none;
}

.bars {
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  height: 12px;
}

.bars i {
  width: 3px;
  border-radius: 2px;
  background: var(--accent);
  animation: bounce 0.9s ease-in-out infinite;
}

.bars i:nth-child(1) {
  height: 60%;
  animation-delay: -0.2s;
}

.bars i:nth-child(2) {
  height: 100%;
  animation-delay: -0.5s;
}

.bars i:nth-child(3) {
  height: 45%;
}

.bars.paused i {
  animation-play-state: paused;
  height: 30%;
}

@keyframes bounce {
  0%,
  100% {
    transform: scaleY(0.45);
  }
  50% {
    transform: scaleY(1);
  }
}

.col-title {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.row-cover {
  width: 38px;
  flex: none;
}

.row-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.row-name {
  font-size: 14px;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.track-row.active .row-name {
  color: var(--accent);
}

.row-artist {
  font-size: 12px;
  color: var(--text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.col-album {
  font-size: 12px;
  color: var(--text-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.col-like {
  display: flex;
  justify-content: center;
}

.like {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  color: var(--text-3);
  opacity: 0;
  transition: color 0.16s ease, background 0.16s ease, opacity 0.16s ease;
}

.like svg {
  width: 15px;
  height: 15px;
}

.track-row:hover .like,
.like.liked {
  opacity: 1;
}

.like:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--text);
}

.like.liked {
  color: #fb7185;
}

.col-duration {
  font-size: 12px;
  color: var(--text-3);
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.list-empty {
  padding: 28px;
  text-align: center;
  font-size: 13px;
  color: var(--text-3);
}

@media (max-width: 900px) {
  .track-list.with-album .list-header,
  .track-list.with-album .track-row {
    grid-template-columns: 36px minmax(0, 1fr) 64px;
  }

  .col-album,
  .col-like {
    display: none;
  }
}
</style>
