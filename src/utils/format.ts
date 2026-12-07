import type { Cover, LyricLine } from '@/types/music'

/** 秒 -> mm:ss */
export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '00:00'
  const total = Math.floor(seconds)
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/** 用两个色值生成封面渐变背景 */
export function coverStyle(cover: Cover): Record<string, string> {
  return {
    background: [
      `radial-gradient(circle at 25% 20%, ${cover.from} 0%, transparent 58%)`,
      `radial-gradient(circle at 78% 82%, ${cover.to} 0%, transparent 62%)`,
      'linear-gradient(150deg, #1b1b26 0%, #0b0b12 100%)'
    ].join(', '),
    color: cover.from
  }
}

/** 解析 LRC 文本为按时间排序的歌词行 */
export function parseLrc(lrc?: string): LyricLine[] {
  if (!lrc) return []
  const lines: LyricLine[] = []
  for (const raw of lrc.split('\n')) {
    const match = raw.match(/^\[(\d{1,2}):(\d{2})(?:[.:](\d{1,3}))?\]\s*(.*)$/)
    if (!match) continue
    const [, min, sec, ms, text] = match
    const time = Number(min) * 60 + Number(sec) + (ms ? Number(`0.${ms.padEnd(2, '0')}`) : 0)
    if (text.trim()) lines.push({ time, text: text.trim() })
  }
  return lines.sort((a, b) => a.time - b.time)
}
