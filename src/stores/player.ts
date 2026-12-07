import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { PlayMode, Track } from '@/types/music'

const STORAGE_KEY = 'muse-player-state'

interface PersistedState {
  likedIds: string[]
  volume: number
  mode: PlayMode
}

function loadPersisted(): Partial<PersistedState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as PersistedState) : {}
  } catch {
    return {}
  }
}

export const usePlayerStore = defineStore('player', () => {
  const audio = new Audio()
  audio.preload = 'metadata'

  const persisted = loadPersisted()

  const queue = ref<Track[]>([])
  const currentIndex = ref(-1)
  const isPlaying = ref(false)
  const currentTime = ref(0)
  const duration = ref(0)
  const volume = ref(typeof persisted.volume === 'number' ? persisted.volume : 0.7)
  const muted = ref(false)
  const mode = ref<PlayMode>(persisted.mode ?? 'sequence')
  const likedIds = ref<string[]>(persisted.likedIds ?? [])
  const localTracks = ref<Track[]>([])
  const queueOpen = ref(false)
  const lyricsOpen = ref(false)
  const message = ref('')
  const isLoading = ref(false)

  audio.volume = volume.value

  const currentTrack = computed<Track | null>(() =>
    currentIndex.value >= 0 ? queue.value[currentIndex.value] ?? null : null
  )
  const isLiked = computed(() => !!currentTrack.value && likedIds.value.includes(currentTrack.value.id))
  const progress = computed(() => (duration.value > 0 ? currentTime.value / duration.value : 0))

  const modeList: PlayMode[] = ['sequence', 'single', 'shuffle']
  const modeLabel: Record<PlayMode, string> = {
    sequence: '顺序播放',
    single: '单曲循环',
    shuffle: '随机播放'
  }

  let toastTimer: number | undefined

  function notify(text: string) {
    message.value = text
    window.clearTimeout(toastTimer)
    toastTimer = window.setTimeout(() => (message.value = ''), 2600)
  }

  function loadCurrent(autoplay = true) {
    const track = currentTrack.value
    if (!track) return
    duration.value = 0
    currentTime.value = 0
    audio.src = track.src
    audio.load()
    if (!autoplay) return
    isLoading.value = true
    const playPromise = audio.play()
    if (playPromise) {
      playPromise
        .then(() => {
          isLoading.value = false
        })
        .catch(() => {
          isLoading.value = false
          isPlaying.value = false
          notify(`《${track.title}》暂时无法播放，试试导入本地音乐`)
        })
    }
  }

  /** 播放某首歌；传入 list 时用该列表覆盖播放队列 */
  function playTrack(track: Track, list?: Track[]) {
    if (list && list.length) {
      const sameQueue =
        queue.value.length === list.length && queue.value.every((item, i) => item.id === list[i]?.id)
      if (!sameQueue) queue.value = [...list]
    } else if (!queue.value.some((item) => item.id === track.id)) {
      queue.value = [...queue.value, track]
    }
    const index = queue.value.findIndex((item) => item.id === track.id)
    if (index < 0) return
    if (index === currentIndex.value && track.src === audio.src) {
      togglePlay()
      return
    }
    currentIndex.value = index
    loadCurrent(true)
  }

  function playQueue(list: Track[], startIndex = 0) {
    if (!list.length) return
    queue.value = [...list]
    currentIndex.value = Math.min(Math.max(startIndex, 0), queue.value.length - 1)
    loadCurrent(true)
  }

  function togglePlay() {
    if (!currentTrack.value) return
    if (audio.paused) {
      const playPromise = audio.play()
      if (playPromise) {
        playPromise.catch(() => {
          isPlaying.value = false
          notify('播放失败，请检查网络或导入本地音乐')
        })
      }
    } else {
      audio.pause()
    }
  }

  function next(auto = false) {
    if (!queue.value.length) return
    if (mode.value === 'shuffle' && queue.value.length > 1) {
      let index = currentIndex.value
      while (index === currentIndex.value) {
        index = Math.floor(Math.random() * queue.value.length)
      }
      currentIndex.value = index
      loadCurrent(true)
      return
    }
    if (currentIndex.value >= queue.value.length - 1) {
      if (auto && mode.value === 'sequence') {
        audio.pause()
        isPlaying.value = false
        return
      }
      currentIndex.value = 0
    } else {
      currentIndex.value += 1
    }
    loadCurrent(true)
  }

  function prev() {
    if (!queue.value.length) return
    if (audio.currentTime > 4) {
      seek(0)
      return
    }
    currentIndex.value = currentIndex.value <= 0 ? queue.value.length - 1 : currentIndex.value - 1
    loadCurrent(true)
  }

  function seek(seconds: number) {
    if (!Number.isFinite(seconds)) return
    const target = Math.min(Math.max(seconds, 0), duration.value || 0)
    audio.currentTime = target
    currentTime.value = target
  }

  function setVolume(value: number) {
    const next = Math.min(Math.max(value, 0), 1)
    volume.value = next
    audio.volume = next
    if (next > 0) {
      muted.value = false
      audio.muted = false
    } else {
      muted.value = true
    }
  }

  function toggleMute() {
    muted.value = !muted.value
    audio.muted = muted.value
  }

  function cycleMode() {
    const index = modeList.indexOf(mode.value)
    mode.value = modeList[(index + 1) % modeList.length] ?? 'sequence'
    notify(modeLabel[mode.value])
  }

  function toggleLike(track: Track) {
    if (likedIds.value.includes(track.id)) {
      likedIds.value = likedIds.value.filter((id) => id !== track.id)
      notify('已取消喜欢')
    } else {
      likedIds.value = [...likedIds.value, track.id]
      notify('已添加到我的收藏')
    }
  }

  function removeLocalTrack(id: string) {
    localTracks.value = localTracks.value.filter((track) => track.id !== id)
    const index = queue.value.findIndex((track) => track.id === id)
    if (index >= 0) removeFromQueue(index)
    likedIds.value = likedIds.value.filter((likedId) => likedId !== id)
  }

  function toggleLikeCurrent() {
    if (currentTrack.value) toggleLike(currentTrack.value)
  }

  function addToQueue(track: Track) {
    if (queue.value.some((item) => item.id === track.id)) {
      notify('已在播放列表中')
      return
    }
    queue.value = [...queue.value, track]
    notify('已添加到播放列表')
  }

  function removeFromQueue(index: number) {
    if (index < 0 || index >= queue.value.length) return
    const removingCurrent = index === currentIndex.value
    queue.value = queue.value.filter((_, i) => i !== index)
    if (!queue.value.length) {
      audio.pause()
      audio.removeAttribute('src')
      currentIndex.value = -1
      currentTime.value = 0
      duration.value = 0
      return
    }
    if (removingCurrent) {
      currentIndex.value = Math.min(index, queue.value.length - 1)
      loadCurrent(isPlaying.value)
    } else if (index < currentIndex.value) {
      currentIndex.value -= 1
    }
  }

  function clearQueue() {
    audio.pause()
    audio.removeAttribute('src')
    queue.value = []
    currentIndex.value = -1
    currentTime.value = 0
    duration.value = 0
    isPlaying.value = false
  }

  /** 导入本地音频文件，返回成功数量 */
  function importFiles(files: FileList | File[]): number {
    const incoming = Array.from(files).filter((file) => file.type.startsWith('audio/') || /\.(mp3|flac|wav|m4a|ogg|aac)$/i.test(file.name))
    if (!incoming.length) {
      notify('没有找到可用的音频文件')
      return 0
    }
    const palette = [
      { from: '#a78bfa', to: '#f472b6' },
      { from: '#38bdf8', to: '#2563eb' },
      { from: '#fbbf24', to: '#f97316' },
      { from: '#4ade80', to: '#0d9488' },
      { from: '#f9a8d4', to: '#9333ea' }
    ]
    const added: Track[] = incoming.map((file, i) => {
      const name = file.name.replace(/\.[^.]+$/, '')
      const [maybeArtist, maybeTitle] = name.split(/\s*-\s*/)
      const hasArtist = !!maybeTitle
      const color = palette[i % palette.length] ?? palette[0]!
      return {
        id: `local-${Date.now()}-${i}`,
        title: hasArtist ? maybeTitle! : name,
        artist: hasArtist ? maybeArtist! : '本地音乐',
        album: '本地导入',
        duration: 0,
        src: URL.createObjectURL(file),
        cover: color,
        local: true
      }
    })
    localTracks.value = [...localTracks.value, ...added]
    notify(`已导入 ${added.length} 首本地音乐`)
    return added.length
  }

  audio.addEventListener('timeupdate', () => {
    currentTime.value = audio.currentTime
  })
  audio.addEventListener('loadedmetadata', () => {
    duration.value = Number.isFinite(audio.duration) ? audio.duration : 0
  })
  audio.addEventListener('durationchange', () => {
    if (Number.isFinite(audio.duration)) duration.value = audio.duration
  })
  audio.addEventListener('play', () => {
    isPlaying.value = true
  })
  audio.addEventListener('pause', () => {
    isPlaying.value = false
  })
  audio.addEventListener('waiting', () => {
    isLoading.value = true
  })
  audio.addEventListener('playing', () => {
    isLoading.value = false
  })
  audio.addEventListener('ended', () => {
    if (mode.value === 'single') {
      audio.currentTime = 0
      void audio.play()
      return
    }
    next(true)
  })
  audio.addEventListener('error', () => {
    if (!currentTrack.value) return
    isLoading.value = false
    notify(`《${currentTrack.value.title}》加载失败，可能是网络问题`)
  })

  watch(
    [likedIds, volume, mode],
    () => {
      const data: PersistedState = {
        likedIds: likedIds.value,
        volume: volume.value,
        mode: mode.value
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    },
    { deep: true }
  )

  return {
    queue,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    muted,
    mode,
    likedIds,
    localTracks,
    queueOpen,
    lyricsOpen,
    message,
    isLoading,
    currentTrack,
    isLiked,
    progress,
    modeLabel,
    playTrack,
    playQueue,
    togglePlay,
    next,
    prev,
    seek,
    setVolume,
    toggleMute,
    cycleMode,
    toggleLike,
    toggleLikeCurrent,
    addToQueue,
    removeFromQueue,
    clearQueue,
    removeLocalTrack,
    importFiles,
    notify
  }
})
