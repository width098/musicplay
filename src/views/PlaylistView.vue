<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlayerStore } from '@/stores/player'
import { getPlaylistById, getTrackById } from '@/data/tracks'
import type { Track } from '@/types/music'
import CoverArt from '@/components/CoverArt.vue'
import TrackList from '@/components/TrackList.vue'

const route = useRoute()
const router = useRouter()
const player = usePlayerStore()

const playlist = computed(() => getPlaylistById(String(route.params.id)))

const listTracks = computed<Track[]>(() =>
  (playlist.value?.trackIds ?? [])
    .map((id) => getTrackById(id))
    .filter((track): track is Track => !!track)
)

const totalTime = computed(() => {
  const minutes = Math.round(listTracks.value.reduce((sum, track) => sum + track.duration, 0) / 60)
  return `${minutes} 分钟`
})

function playAll(shuffle = false) {
  if (!listTracks.value.length) return
  if (shuffle) {
    const shuffled = [...listTracks.value].sort(() => Math.random() - 0.5)
    player.playQueue(shuffled, 0)
    return
  }
  player.playQueue(listTracks.value, 0)
}

function onPlay(track: Track, list: Track[]) {
  player.playTrack(track, list)
}
</script>

<template>
  <div v-if="playlist" class="playlist-page">
    <div class="playlist-head">
      <CoverArt :cover="playlist.cover" :title="playlist.name" :rounded="22" class="head-cover" />
      <div class="head-info">
        <span class="eyebrow">歌单</span>
        <h1>{{ playlist.name }}</h1>
        <p>{{ playlist.desc }}</p>
        <div class="meta">
          <span>{{ listTracks.length }} 首歌曲</span>
          <span class="dot" />
          <span>{{ totalTime }}</span>
        </div>
        <div class="actions">
          <button class="primary-button" @click="playAll()">
            <svg viewBox="0 0 24 24" fill="currentColor" class="btn-icon"><path d="M8 5.4v13.2L19 12z" /></svg>
            播放全部
          </button>
          <button class="ghost-button" @click="playAll(true)">随机播放</button>
        </div>
      </div>
    </div>

    <TrackList :tracks="listTracks" @play="onPlay" />
  </div>

  <div v-else class="empty-state">
    <h3>歌单不存在</h3>
    <p>这个歌单可能已经被移除，去发现页看看别的吧。</p>
    <button class="ghost-button" @click="router.push('/')">回到发现音乐</button>
  </div>
</template>

<style scoped>
.playlist-page {
  padding-bottom: 40px;
}

.playlist-head {
  display: flex;
  align-items: flex-end;
  gap: 32px;
  padding: 20px 0 34px;
}

.head-cover {
  width: 208px;
  flex: none;
  box-shadow: 0 24px 56px rgba(0, 0, 0, 0.5);
}

.head-info {
  min-width: 0;
}

.eyebrow {
  font-size: 11px;
  letter-spacing: 3px;
  color: var(--text-3);
}

.head-info h1 {
  margin-top: 10px;
  font-size: clamp(28px, 3vw, 40px);
  font-weight: 800;
  letter-spacing: -0.5px;
}

.head-info p {
  margin-top: 10px;
  max-width: 520px;
  font-size: 13px;
  line-height: 1.7;
  color: var(--text-2);
}

.meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 14px;
  font-size: 12px;
  color: var(--text-3);
}

.dot {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--text-3);
}

.actions {
  display: flex;
  gap: 12px;
  margin-top: 24px;
}

.btn-icon {
  width: 16px;
  height: 16px;
}

@media (max-width: 820px) {
  .playlist-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
  }

  .head-cover {
    width: 150px;
  }
}
</style>
