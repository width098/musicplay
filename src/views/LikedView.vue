<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePlayerStore } from '@/stores/player'
import { tracks } from '@/data/tracks'
import type { Track } from '@/types/music'
import TrackList from '@/components/TrackList.vue'
import CoverArt from '@/components/CoverArt.vue'

const player = usePlayerStore()
const router = useRouter()
const fileInput = ref<HTMLInputElement | null>(null)

const likedTracks = computed<Track[]>(() => {
  const all = [...tracks, ...player.localTracks]
  return all.filter((track) => player.likedIds.includes(track.id))
})

const cover = computed(() => likedTracks.value[0]?.cover ?? { from: '#a78bfa', to: '#f472b6' })

function playAll() {
  if (likedTracks.value.length) player.playQueue(likedTracks.value, 0)
}

function onPlay(track: Track, list: Track[]) {
  player.playTrack(track, list)
}

function onFilesChange(event: Event) {
  const input = event.target as HTMLInputElement
  if (input.files && input.files.length) {
    const count = player.importFiles(input.files)
    if (count > 0) void router.push('/local')
  }
  input.value = ''
}
</script>

<template>
  <div class="liked-page">
    <div class="liked-head">
      <div class="cover-wrap">
        <CoverArt :cover="cover" title="收藏" :rounded="22" class="head-cover" />
        <span class="heart-badge">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.4 5.9a5 5 0 0 0-7-.1L12 7.2l-1.4-1.4a5 5 0 0 0-7 7.1L12 21l8.4-8.1a5 5 0 0 0 0-7z" />
          </svg>
        </span>
      </div>
      <div class="head-info">
        <span class="eyebrow">我的音乐</span>
        <h1>我喜欢的音乐</h1>
        <p>{{ likedTracks.length }} 首歌曲 · 收藏会保存在本地，下次打开还在</p>
        <div class="actions">
          <button class="primary-button" :disabled="!likedTracks.length" @click="playAll">
            <svg viewBox="0 0 24 24" fill="currentColor" class="btn-icon"><path d="M8 5.4v13.2L19 12z" /></svg>
            播放全部
          </button>
          <button class="ghost-button" @click="fileInput?.click()">导入本地音乐</button>
          <input ref="fileInput" type="file" accept="audio/*" multiple hidden @change="onFilesChange" />
        </div>
      </div>
    </div>

    <TrackList v-if="likedTracks.length" :tracks="likedTracks" @play="onPlay" />

    <div v-else class="empty-state">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" class="empty-icon">
        <path d="M20.4 5.9a5 5 0 0 0-7-.1L12 7.2l-1.4-1.4a5 5 0 0 0-7 7.1L12 21l8.4-8.1a5 5 0 0 0 0-7z" />
      </svg>
      <h3>还没有喜欢的歌</h3>
      <p>在歌曲列表里点亮小心心，喜欢的歌就会出现在这里。</p>
      <button class="ghost-button" @click="router.push('/')">去发现音乐</button>
    </div>
  </div>
</template>

<style scoped>
.liked-page {
  padding-bottom: 40px;
}

.liked-head {
  display: flex;
  align-items: flex-end;
  gap: 32px;
  padding: 20px 0 34px;
}

.cover-wrap {
  position: relative;
  width: 208px;
  flex: none;
}

.head-cover {
  box-shadow: 0 24px 56px rgba(0, 0, 0, 0.5);
}

.heart-badge {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: #fb7185;
  background: rgba(12, 10, 18, 0.6);
  backdrop-filter: blur(8px);
}

.heart-badge svg {
  width: 20px;
  height: 20px;
}

.eyebrow {
  font-size: 11px;
  letter-spacing: 3px;
  color: var(--text-3);
}

.head-info h1 {
  margin-top: 10px;
  font-size: clamp(26px, 3vw, 38px);
  font-weight: 800;
  letter-spacing: -0.5px;
}

.head-info p {
  margin-top: 10px;
  font-size: 13px;
  color: var(--text-2);
}

.actions {
  display: flex;
  gap: 12px;
  margin-top: 22px;
}

.btn-icon {
  width: 16px;
  height: 16px;
}

.empty-icon {
  width: 46px;
  height: 46px;
  color: var(--text-3);
}

@media (max-width: 820px) {
  .liked-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
  }

  .cover-wrap {
    width: 150px;
  }
}
</style>
