<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { usePlayerStore } from '@/stores/player'
import { getTrackById, playlists, tracks } from '@/data/tracks'
import type { Playlist, Track } from '@/types/music'
import PlaylistCard from '@/components/PlaylistCard.vue'
import TrackList from '@/components/TrackList.vue'
import CoverArt from '@/components/CoverArt.vue'

const player = usePlayerStore()
const router = useRouter()

const featured = playlists[0]!
const featuredTracks = computed(() =>
  featured.trackIds.map((id) => getTrackById(id)).filter((track): track is Track => !!track)
)
const stack = computed(() => playlists.slice(0, 3))

const hotTracks = computed(() => tracks.slice(0, 8))

const today = new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })

function playFeatured() {
  if (featuredTracks.value.length) player.playQueue(featuredTracks.value, 0)
}

function openPlaylist(list: Playlist) {
  void router.push(`/playlist/${list.id}`)
}

function onPlay(track: Track, list: Track[]) {
  player.playTrack(track, list)
}
</script>

<template>
  <div class="discover">
    <section class="hero">
      <div class="hero-copy">
        <span class="hero-tag">今日推荐 · {{ today }}</span>
        <h1>把耳朵交给<br /><span class="gradient-text">此刻的心情</span></h1>
        <p>6 首为你挑好的歌，从夜航到天亮。戴上耳机，世界就只剩下你。</p>
        <div class="hero-actions">
          <button class="primary-button" @click="playFeatured">
            <svg viewBox="0 0 24 24" fill="currentColor" class="btn-icon"><path d="M8 5.4v13.2L19 12z" /></svg>
            立即播放
          </button>
          <button class="ghost-button" @click="openPlaylist(featured)">查看歌单</button>
        </div>
        <div class="hero-stats">
          <span><strong>10</strong> 首曲库</span>
          <span class="divider" />
          <span><strong>6</strong> 个歌单</span>
          <span class="divider" />
          <span>无损音质 · 本地优先</span>
        </div>
      </div>

      <div class="hero-visual">
        <div class="stack">
          <CoverArt
            v-for="(list, index) in stack"
            :key="list.id"
            :cover="list.cover"
            :title="list.name"
            :rounded="18"
            class="stack-cover"
            :style="{ '--i': index }"
          />
        </div>
        <div class="glow" />
      </div>
    </section>

    <div class="section-head">
      <div>
        <h2>推荐歌单</h2>
        <p>按照你最近的口味，慢慢地更新</p>
      </div>
      <button class="section-more" @click="player.playQueue(tracks, 0)">播放全部 →</button>
    </div>

    <section class="playlist-grid">
      <PlaylistCard v-for="list in playlists" :key="list.id" :playlist="list" />
    </section>

    <div class="section-head">
      <div>
        <h2>猜你喜欢</h2>
        <p>点击任意一行即可开始播放</p>
      </div>
      <button class="section-more" @click="player.playQueue(tracks, 0)">播放全部 →</button>
    </div>

    <TrackList :tracks="hotTracks" @play="onPlay" />
  </div>
</template>

<style scoped>
.discover {
  padding-bottom: 40px;
}

.hero {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(280px, 0.9fr);
  gap: 24px;
  margin-top: 6px;
  padding: 44px 44px 40px;
  border-radius: 26px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background:
    radial-gradient(circle at 85% 15%, rgba(167, 139, 250, 0.28), transparent 55%),
    radial-gradient(circle at 5% 100%, rgba(56, 189, 248, 0.16), transparent 50%),
    linear-gradient(140deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.015));
  overflow: hidden;
}

.hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px);
  background-size: 26px 26px;
  mask-image: radial-gradient(circle at 70% 30%, #000, transparent 70%);
  -webkit-mask-image: radial-gradient(circle at 70% 30%, #000, transparent 70%);
  pointer-events: none;
}

.hero-copy {
  position: relative;
  z-index: 1;
}

.hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 11px;
  letter-spacing: 1px;
  color: var(--text-2);
  border: 1px solid var(--line-strong);
  background: rgba(255, 255, 255, 0.05);
}

.hero h1 {
  margin-top: 18px;
  font-size: clamp(28px, 3.4vw, 44px);
  line-height: 1.18;
  letter-spacing: -0.5px;
  font-weight: 800;
}

.gradient-text {
  background: var(--gradient);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero p {
  margin-top: 16px;
  max-width: 420px;
  font-size: 13px;
  line-height: 1.8;
  color: var(--text-2);
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 26px;
}

.btn-icon {
  width: 16px;
  height: 16px;
}

.hero-stats {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 30px;
  font-size: 12px;
  color: var(--text-3);
}

.hero-stats strong {
  color: var(--text);
  font-weight: 600;
  margin-right: 3px;
}

.divider {
  width: 1px;
  height: 12px;
  background: var(--line-strong);
}

.hero-visual {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 240px;
}

.stack {
  position: relative;
  width: min(250px, 100%);
  aspect-ratio: 1;
  transform: rotate(-4deg);
}

.stack-cover {
  position: absolute;
  inset: 0;
  width: 100%;
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.5);
  transform: translate(calc((var(--i) - 1) * 16%), calc(var(--i) * -8%)) rotate(calc((var(--i) - 1) * 7deg)) scale(calc(1 - var(--i) * 0.05));
  opacity: calc(1 - var(--i) * 0.18);
  transition: transform 0.4s ease;
}

.stack-cover:nth-child(1) {
  z-index: 3;
}

.stack-cover:nth-child(2) {
  z-index: 2;
}

.stack-cover:nth-child(3) {
  z-index: 1;
}

.hero:hover .stack-cover {
  transform: translate(calc((var(--i) - 1) * 22%), calc(var(--i) * -4%)) rotate(calc((var(--i) - 1) * 10deg)) scale(calc(1 - var(--i) * 0.04));
}

.glow {
  position: absolute;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(167, 139, 250, 0.35), transparent 65%);
  filter: blur(30px);
  z-index: 0;
}

.playlist-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(196px, 1fr));
  gap: 16px;
}

@media (max-width: 1000px) {
  .hero {
    grid-template-columns: 1fr;
    padding: 32px;
  }

  .hero-visual {
    display: none;
  }
}
</style>
