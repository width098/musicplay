<script setup lang="ts">
import { usePlayerStore } from '@/stores/player'
import { formatTime } from '@/utils/format'
import CoverArt from './CoverArt.vue'

const player = usePlayerStore()
</script>

<template>
  <Transition name="panel">
    <section v-if="player.queueOpen" class="floating-panel queue-panel">
      <header class="panel-head">
        <div>
          <strong>播放列表</strong>
          <span class="count">{{ player.queue.length }} 首</span>
        </div>
        <button class="clear-btn" @click="player.clearQueue()">清空</button>
      </header>

      <div class="queue-body">
        <div
          v-for="(track, index) in player.queue"
          :key="track.id"
          class="queue-row"
          :class="{ active: index === player.currentIndex }"
          @click="player.playTrack(track, player.queue)"
        >
          <span class="queue-index">
            <span v-if="index === player.currentIndex" class="dot" />
            <template v-else>{{ index + 1 }}</template>
          </span>
          <CoverArt :cover="track.cover" :title="track.title" :rounded="6" class="queue-cover" />
          <span class="queue-text">
            <strong>{{ track.title }}</strong>
            <small>{{ track.artist }}</small>
          </span>
          <span class="queue-time">{{ formatTime(track.duration) }}</span>
          <button class="remove" title="从列表移除" @click.stop="player.removeFromQueue(index)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
            </svg>
          </button>
        </div>

        <div v-if="!player.queue.length" class="queue-empty">
          <p>播放列表是空的</p>
          <span>去发现页挑几首歌吧</span>
        </div>
      </div>
    </section>
  </Transition>
</template>

<style scoped>
.queue-panel {
  display: flex;
  flex-direction: column;
  width: 380px;
  max-height: min(560px, calc(100vh - var(--player-height) - 40px));
  overflow: hidden;
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px 14px;
  border-bottom: 1px solid var(--line);
}

.panel-head strong {
  font-size: 15px;
}

.count {
  margin-left: 10px;
  font-size: 12px;
  color: var(--text-3);
}

.clear-btn {
  font-size: 12px;
  color: var(--text-3);
  transition: color 0.18s ease;
}

.clear-btn:hover {
  color: var(--text);
}

.queue-body {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
}

.queue-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.16s ease;
}

.queue-row:hover {
  background: rgba(255, 255, 255, 0.06);
}

.queue-row.active {
  background: rgba(167, 139, 250, 0.12);
}

.queue-index {
  width: 18px;
  flex: none;
  font-size: 11px;
  color: var(--text-3);
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
}

.queue-cover {
  width: 36px;
  flex: none;
}

.queue-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 0;
}

.queue-text strong {
  font-size: 13px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.queue-row.active .queue-text strong {
  color: var(--accent);
}

.queue-text small {
  font-size: 11px;
  color: var(--text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.queue-time {
  font-size: 11px;
  color: var(--text-3);
  font-variant-numeric: tabular-nums;
}

.remove {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  color: var(--text-3);
  opacity: 0;
  transition: all 0.16s ease;
}

.remove svg {
  width: 13px;
  height: 13px;
}

.queue-row:hover .remove {
  opacity: 1;
}

.remove:hover {
  color: var(--text);
  background: rgba(255, 255, 255, 0.1);
}

.queue-empty {
  padding: 48px 20px;
  text-align: center;
  color: var(--text-3);
}

.queue-empty p {
  font-size: 14px;
  color: var(--text-2);
  margin-bottom: 6px;
}

.queue-empty span {
  font-size: 12px;
}
</style>
