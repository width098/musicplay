<script setup lang="ts">
import { computed, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue: number
    max: number
    disabled?: boolean
    thin?: boolean
  }>(),
  { disabled: false, thin: false }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void
  (e: 'preview', value: number): void
  (e: 'change', value: number): void
}>()

const rootRef = ref<HTMLDivElement | null>(null)
const dragging = ref(false)
const draft = ref(0)

const percent = computed(() => {
  const value = dragging.value ? draft.value : props.modelValue
  if (!props.max || !Number.isFinite(props.max)) return 0
  return Math.min(100, Math.max(0, (value / props.max) * 100))
})

function valueAt(clientX: number): number {
  const el = rootRef.value
  if (!el) return 0
  const rect = el.getBoundingClientRect()
  const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
  return ratio * props.max
}

function onPointerDown(event: PointerEvent) {
  if (props.disabled) return
  dragging.value = true
  draft.value = valueAt(event.clientX)
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  emit('preview', draft.value)
  emit('update:modelValue', draft.value)
}

function onPointerMove(event: PointerEvent) {
  if (!dragging.value) return
  draft.value = valueAt(event.clientX)
  emit('preview', draft.value)
  emit('update:modelValue', draft.value)
}

function onPointerUp(event: PointerEvent) {
  if (!dragging.value) return
  const value = valueAt(event.clientX)
  dragging.value = false
  emit('change', value)
}
</script>

<template>
  <div
    ref="rootRef"
    class="range"
    :class="{ dragging, disabled, thin }"
    role="slider"
    :aria-valuenow="Math.round(modelValue)"
    :aria-valuemax="Math.round(max)"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
  >
    <div class="track">
      <div class="fill" :style="{ width: `${percent}%` }" />
      <div class="thumb" :style="{ left: `${percent}%` }" />
    </div>
  </div>
</template>

<style scoped>
.range {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 16px;
  cursor: pointer;
  touch-action: none;
}

.range.disabled {
  cursor: default;
  opacity: 0.5;
}

.track {
  position: relative;
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
}

.range.thin .track {
  height: 3px;
}

.fill {
  position: absolute;
  inset: 0 auto 0 0;
  border-radius: inherit;
  background: linear-gradient(90deg, #a78bfa, #f472b6 70%, #fda4af);
}

.thumb {
  position: absolute;
  top: 50%;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #fff;
  transform: translate(-50%, -50%) scale(0);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  transition: transform 0.16s ease;
}

.range:hover .thumb,
.range.dragging .thumb {
  transform: translate(-50%, -50%) scale(1);
}

.range.dragging .track {
  height: 5px;
}
</style>
