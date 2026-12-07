<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { usePlayerStore } from '@/stores/player'
import TrackList from '@/components/TrackList.vue'
import type { Track } from '@/types/music'

const player = usePlayerStore()
const fileInput = ref<HTMLInputElement | null>(null)
const dragging = ref(false)

const localTracks = computed(() => player.localTracks)

function pick() {
  fileInput.value?.click()
}

function onFilesChange(event: Event) {
  const input = event.target as HTMLInputElement
  if (input.files && input.files.length) player.importFiles(input.files)
  input.value = ''
}

function onPlay(track: Track, list: Track[]) {
  player.playTrack(track, list)
}

function onDragOver(event: DragEvent) {
  event.preventDefault()
  dragging.value = true
}

function onDragLeave(event: DragEvent) {
  if (event.currentTarget === event.target) dragging.value = false
}

function onDrop(event: DragEvent) {
  event.preventDefault()
  dragging.value = false
  if (event.dataTransfer?.files.length) player.importFiles(event.dataTransfer.files)
}

function onPaste(event: ClipboardEvent) {
  const files = event.clipboardData?.files
  if (files && files.length) player.importFiles(files)
}

onMounted(() => window.addEventListener('paste', onPaste))
onBeforeUnmount(() => window.removeEventListener('paste', onPaste))
</script>

<template>
  <div class="local-page" @dragover="onDragOver" @dragleave="onDragLeave" @drop="onDrop">
    <div class="local-head">
      <div>
        <span class="eyebrow">我的音乐</span>
        <h1>本地音乐</h1>
        <p>把 mp3 / flac / wav 拖进窗口，或点击右侧按钮导入。文件只在本地读取，不会上传。</p>
      </div>
      <button class="primary-button" @click="pick">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="btn-icon">
          <path d="M12 5v14M5 12h14" stroke-linecap="round" />
        </svg>
        导入音乐
      </button>
      <input ref="fileInput" type="file" accept="audio/*,.mp3,.flac,.wav,.m4a,.ogg" multiple hidden @change="onFilesChange" />
    </div>

    <div v-if="dragging" class="drop-mask">
      <div class="drop-card">
        <strong>松开鼠标即可导入</strong>
        <span>支持批量拖入音频文件</span>
      </div>
    </div>

    <TrackList v-if="localTracks.length" :tracks="localTracks" :show-album="false" @play="onPlay" />

    <div v-else class="empty-state">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" class="empty-icon">
        <path d="M9 18V6l10-2v12" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="16" cy="16" r="3" />
      </svg>
      <h3>还没有本地音乐</h3>
      <p>点击「导入音乐」选择文件，或者直接把音频拖到此处。</p>
      <button class="ghost-button" @click="pick">选择文件</button>
    </div>
  </div>
</template>

<style scoped>
.local-page {
  position: relative;
  min-height: 100%;
  padding-bottom: 40px;
}

.local-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 0 30px;
}

.eyebrow {
  font-size: 11px;
  letter-spacing: 3px;
  color: var(--text-3);
}

.local-head h1 {
  margin-top: 10px;
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 800;
  letter-spacing: -0.5px;
}

.local-head p {
  margin-top: 10px;
  max-width: 520px;
  font-size: 13px;
  line-height: 1.7;
  color: var(--text-2);
}

.btn-icon {
  width: 15px;
  height: 15px;
}

.empty-icon {
  width: 46px;
  height: 46px;
  color: var(--text-3);
}

.drop-mask {
  position: fixed;
  inset: 0;
  z-index: 70;
  display: grid;
  place-items: center;
  background: rgba(8, 8, 12, 0.6);
  backdrop-filter: blur(4px);
}

.drop-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 40px 60px;
  border-radius: 20px;
  border: 1px dashed rgba(167, 139, 250, 0.7);
  background: rgba(24, 20, 40, 0.9);
  text-align: center;
  pointer-events: none;
}

.drop-card strong {
  font-size: 16px;
}

.drop-card span {
  font-size: 12px;
  color: var(--text-3);
}
</style>
