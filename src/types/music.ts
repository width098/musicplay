/** 播放模式：顺序 / 单曲循环 / 随机 */
export type PlayMode = 'sequence' | 'single' | 'shuffle'

export interface Cover {
  from: string
  to: string
}

export interface Track {
  id: string
  title: string
  artist: string
  album: string
  /** 时长（秒），仅用于列表展示 */
  duration: number
  src: string
  cover: Cover
  /** LRC 歌词，纯音乐可省略 */
  lyrics?: string
  /** 是否为本地导入的音频 */
  local?: boolean
}

export interface Playlist {
  id: string
  name: string
  desc: string
  cover: Cover
  trackIds: string[]
}

export interface LyricLine {
  time: number
  text: string
}
