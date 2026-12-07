<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlayerStore } from '@/stores/player'
import { tracks } from '@/data/tracks'
import CoverArt from './CoverArt.vue'

const player = usePlayerStore()
const router = useRouter()
const route = useRoute()

const keyword = ref('')
const focused = ref(false)

watch(
  () => route.path,
  () => {
    keyword.value = ''
    focused.value = false
  }
)

const results = computed(() => {
  const query = keyword.value.trim().toLowerCase()
  if (!query) return []
  const all = [...tracks, ...player.localTracks]
  return all
    .filter((track) => `${track.title} ${track.artist} ${track.album}`.toLowerCase().includes(query))
    .slice(0, 6)
})

function playResult(index: number) {
  const track = results.value[index]
  if (!track) return
  player.playTrack(track, results.value)
  keyword.value = ''
  focused.value = false
}

function onSubmit() {
  if (results.value.length) playResult(0)
}
</script>

<template>
  <header class="topbar">
    <div class="history">
      <button class="icon-button" title="后退" @click="router.back()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M15 5l-7 7 7 7" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <button class="icon-button" title="前进" @click="router.forward()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M9 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </div>

    <div class="search" :class="{ focused }">
      <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16 16l4 4" stroke-linecap="round" />
      </svg>
      <input
        v-model="keyword"
        type="text"
        placeholder="搜索歌曲、歌手或专辑"
        @focus="focused = true"
        @blur="focused = false"
        @keydown.enter="onSubmit"
        @keydown.esc="keyword = ''"
      />
      <kbd v-if="!keyword">/</kbd>
      <button v-else class="clear" @click="keyword = ''">×</button>

      <Transition name="panel">
        <div v-if="focused && keyword.trim()" class="result-panel">
          <p class="result-title">搜索结果</p>
          <button
            v-for="(track, index) in results"
            :key="track.id"
            class="result-item"
            @mousedown.prevent="playResult(index)"
          >
            <CoverArt :cover="track.cover" :title="track.title" :rounded="6" class="result-cover" />
            <span class="result-text">
              <strong>{{ track.title }}</strong>
              <small>{{ track.artist }} · {{ track.album }}</small>
            </span>
            <span class="result-action">播放</span>
          </button>
          <p v-if="!results.length" class="result-empty">没有找到相关歌曲</p>
        </div>
      </Transition>
    </div>

    <div class="account">
      <button class="icon-button" title="通知">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
          <path d="M18 8a6 6 0 1 0-12 0c0 5-2 6-2 6h16s-2-1-2-6" stroke-linejoin="round" />
          <path d="M10.5 20a2 2 0 0 0 3 0" stroke-linecap="round" />
        </svg>
      </button>
      <div class="avatar">L</div>
      <span class="user-name">本地用户</span>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  display: flex;
  align-items: center;
  gap: 20px;
  height: 76px;
  padding: 0 32px;
  flex: none;
}

.history {
  display: flex;
  gap: 2px;
}

.history .icon-button {
  background: rgba(255, 255, 255, 0.05);
}

.search {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  width: min(380px, 40vw);
  height: 40px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.04);
  transition: border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
}

.search.focused {
  border-color: rgba(167, 139, 250, 0.5);
  background: rgba(255, 255, 255, 0.07);
  box-shadow: 0 0 0 4px rgba(167, 139, 250, 0.1);
}

.search-icon {
  width: 17px;
  height: 17px;
  flex: none;
  color: var(--text-3);
}

.search input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-size: 13px;
}

.search input::placeholder {
  color: var(--text-3);
}

.search kbd {
  padding: 1px 7px;
  border-radius: 5px;
  font-size: 11px;
  color: var(--text-3);
  border: 1px solid var(--line);
}

.clear {
  color: var(--text-3);
  font-size: 16px;
  line-height: 1;
}

.clear:hover {
  color: var(--text);
}

.result-panel {
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  right: 0;
  max-height: 360px;
  overflow-y: auto;
  padding: 8px;
  border-radius: 16px;
  border: 1px solid var(--line);
  background: rgba(18, 18, 26, 0.97);
  backdrop-filter: blur(20px);
  box-shadow: var(--shadow-lg);
  z-index: 40;
}

.result-title {
  padding: 6px 10px 8px;
  font-size: 11px;
  letter-spacing: 1px;
  color: var(--text-3);
}

.result-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 10px;
  border-radius: 10px;
  text-align: left;
  transition: background 0.15s ease;
}

.result-item:hover {
  background: rgba(255, 255, 255, 0.07);
}

.result-cover {
  width: 34px;
  flex: none;
}

.result-text {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}

.result-text strong {
  font-size: 13px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.result-text small {
  font-size: 11px;
  color: var(--text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.result-action {
  font-size: 11px;
  color: var(--accent);
  opacity: 0;
  transition: opacity 0.15s ease;
}

.result-item:hover .result-action {
  opacity: 1;
}

.result-empty {
  padding: 16px 10px;
  font-size: 12px;
  color: var(--text-3);
  text-align: center;
}

.account {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
}

.avatar {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  font-size: 13px;
  font-weight: 600;
  color: #14101f;
  background: var(--gradient);
}

.user-name {
  font-size: 13px;
  color: var(--text-2);
}

@media (max-width: 960px) {
  .user-name,
  .account .icon-button {
    display: none;
  }
}
</style>
