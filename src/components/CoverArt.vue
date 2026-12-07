<script setup lang="ts">
import { computed } from 'vue'
import type { Cover } from '@/types/music'
import { coverStyle } from '@/utils/format'

const props = withDefaults(
  defineProps<{
    cover: Cover
    title?: string
    rounded?: number
    spinning?: boolean
  }>(),
  { title: '', rounded: 14, spinning: false }
)

const style = computed(() => ({
  ...coverStyle(props.cover),
  borderRadius: `${props.rounded}px`
}))

const mark = computed(() => props.title.trim().slice(0, 1))
</script>

<template>
  <div class="cover-art" :class="{ spinning }" :style="style">
    <span v-if="mark" class="mark">{{ mark }}</span>
    <span class="sheen" />
  </div>
</template>

<style scoped>
.cover-art {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  aspect-ratio: 1;
  width: 100%;
  background-color: #101018;
  container-type: size;
}

.cover-art.spinning {
  animation: spin 18s linear infinite;
  border-radius: 50%;
}

.mark {
  font-size: 2rem;
  font-size: 40cqw;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 0 6px 24px rgba(0, 0, 0, 0.35);
  mix-blend-mode: soft-light;
  user-select: none;
}

.sheen {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.26) 0%, transparent 42%),
    radial-gradient(circle at 70% 90%, rgba(255, 255, 255, 0.12), transparent 55%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.07);
  pointer-events: none;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
