<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlayerStore } from '@/stores/player'
import { playlists } from '@/data/tracks'

const player = usePlayerStore()
const route = useRoute()
const router = useRouter()
const fileInput = ref<HTMLInputElement | null>(null)

const navItems = computed(() => [
  { path: '/', label: '发现音乐', icon: 'disc' },
  { path: '/liked', label: '我的收藏', icon: 'heart', badge: player.likedIds.length },
  { path: '/local', label: '本地音乐', icon: 'folder', badge: player.localTracks.length }
])

function isActive(path: string) {
  return path === '/' ? route.path === '/' : route.path.startsWith(path)
}

function pickFiles() {
  fileInput.value?.click()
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
  <aside class="sidebar">
    <div class="brand">
      <span class="logo">
        <span class="logo-dot" />
      </span>
      <div class="brand-text">
        <strong>MUSE</strong>
        <span>音乐播放器</span>
      </div>
    </div>

    <nav class="nav">
      <RouterLink
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="nav-item"
        :class="{ active: isActive(item.path) }"
      >
        <span class="nav-icon">
          <svg v-if="item.icon === 'disc'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="2.6" />
          </svg>
          <svg v-else-if="item.icon === 'heart'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
            <path d="M20.4 5.9a5 5 0 0 0-7-.1L12 7.2l-1.4-1.4a5 5 0 0 0-7 7.1L12 21l8.4-8.1a5 5 0 0 0 0-7z" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
            <path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          </svg>
        </span>
        <span class="nav-label">{{ item.label }}</span>
        <span v-if="item.badge" class="nav-badge">{{ item.badge }}</span>
      </RouterLink>
    </nav>

    <div class="list-head">
      <span>我的歌单</span>
      <span class="count">{{ playlists.length }}</span>
    </div>

    <div class="playlist-list">
      <RouterLink
        v-for="list in playlists"
        :key="list.id"
        :to="`/playlist/${list.id}`"
        class="playlist-item"
        :class="{ active: route.path === `/playlist/${list.id}` }"
      >
        <span class="playlist-cover" :style="{ background: `linear-gradient(140deg, ${list.cover.from}, ${list.cover.to})` }">
          {{ list.name.slice(0, 1) }}
        </span>
        <span class="playlist-name">{{ list.name }}</span>
      </RouterLink>
    </div>

    <div class="sidebar-foot">
      <button class="import-card" @click="pickFiles">
        <span class="plus">＋</span>
        <span>
          <strong>导入本地音乐</strong>
          <small>支持 mp3 / flac / wav</small>
        </span>
      </button>
      <input
        ref="fileInput"
        class="hidden-input"
        type="file"
        accept="audio/*,.mp3,.flac,.wav,.m4a,.ogg"
        multiple
        @change="onFilesChange"
      />
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 26px 18px 20px;
  border-right: 1px solid var(--line);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.035), rgba(255, 255, 255, 0.012));
  backdrop-filter: blur(18px);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 8px 26px;
}

.logo {
  position: relative;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: var(--gradient);
  box-shadow: 0 8px 22px rgba(167, 139, 250, 0.35);
}

.logo::before {
  content: '';
  width: 13px;
  height: 13px;
  border-radius: 50%;
  border: 3px solid rgba(12, 10, 20, 0.85);
  background: #fff;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.brand-text strong {
  font-size: 17px;
  letter-spacing: 3px;
}

.brand-text span {
  font-size: 11px;
  color: var(--text-3);
  letter-spacing: 1px;
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  height: 42px;
  padding: 0 12px;
  border-radius: 12px;
  color: var(--text-2);
  font-size: 14px;
  transition: color 0.18s ease, background 0.18s ease;
}

.nav-item:hover {
  color: var(--text);
  background: rgba(255, 255, 255, 0.05);
}

.nav-item.active {
  color: var(--text);
  background: linear-gradient(90deg, rgba(167, 139, 250, 0.22), rgba(167, 139, 250, 0.04));
}

.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 11px;
  bottom: 11px;
  width: 3px;
  border-radius: 3px;
  background: var(--gradient);
}

.nav-icon {
  display: inline-flex;
  width: 20px;
  height: 20px;
}

.nav-icon svg {
  width: 100%;
  height: 100%;
}

.nav-label {
  flex: 1;
}

.nav-badge {
  min-width: 20px;
  padding: 0 6px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  font-size: 11px;
  color: var(--text-2);
  background: rgba(255, 255, 255, 0.08);
}

.list-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28px 12px 10px;
  font-size: 12px;
  letter-spacing: 1px;
  color: var(--text-3);
}

.list-head .count {
  color: var(--text-3);
}

.playlist-list {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0 -6px;
  padding: 0 6px;
}

.playlist-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 8px;
  border-radius: 10px;
  font-size: 13px;
  color: var(--text-2);
  transition: background 0.18s ease, color 0.18s ease;
}

.playlist-item:hover {
  color: var(--text);
  background: rgba(255, 255, 255, 0.05);
}

.playlist-item.active {
  color: var(--text);
  background: rgba(255, 255, 255, 0.07);
}

.playlist-cover {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  flex: none;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  color: rgba(12, 10, 20, 0.72);
}

.playlist-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sidebar-foot {
  padding-top: 14px;
}

.import-card {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: 1px dashed rgba(255, 255, 255, 0.16);
  color: var(--text-2);
  text-align: left;
  transition: border-color 0.18s ease, background 0.18s ease, color 0.18s ease;
}

.import-card:hover {
  color: var(--text);
  border-color: rgba(167, 139, 250, 0.55);
  background: rgba(167, 139, 250, 0.08);
}

.import-card strong {
  display: block;
  font-size: 13px;
  font-weight: 600;
}

.import-card small {
  font-size: 11px;
  color: var(--text-3);
}

.plus {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  font-size: 16px;
  background: rgba(255, 255, 255, 0.07);
}

.hidden-input {
  display: none;
}
</style>
