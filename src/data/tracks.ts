import type { Playlist, Track } from '@/types/music'

/**
 * 演示曲库。
 * 音频来源为 SoundHelix 的公开示例曲（算法生成的器乐），方便直接在线试听；
 * 断网也可以点「导入本地音乐」加载自己的 mp3 / flac / wav。
 */
const SAMPLE = (n: number) => `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${n}.mp3`

export const tracks: Track[] = [
  {
    id: 't1',
    title: '夜航星',
    artist: '陈屿',
    album: '夜航',
    duration: 252,
    src: SAMPLE(1),
    cover: { from: '#6d8bff', to: '#9b5cff' },
    lyrics: `[00:00.00]夜航星
[00:10.00]作词：陈屿
[00:16.00]作曲：陈屿
[00:24.00]城市的灯 在身后慢慢变小
[00:33.00]我把耳机调到最大的音量
[00:42.00]穿过隧道 穿过没有名字的桥
[00:51.00]风把白昼吹成了碎片
[01:00.00]如果夜是一片海
[01:09.00]我就是那颗不肯熄灭的星
[01:18.00]哪怕只有一点点光
[01:27.00]也要替你照亮回家的路
[01:36.00]（间奏）
[02:06.00]如果夜是一片海
[02:15.00]我就是那颗不肯熄灭的星
[02:24.00]哪怕只有一点点光
[02:33.00]也要替你照亮回家的路
[02:42.00]天亮之前 我们都不算走散`
  },
  {
    id: 't2',
    title: '夏日回响',
    artist: '林西',
    album: '热浪',
    duration: 236,
    src: SAMPLE(2),
    cover: { from: '#ffb15c', to: '#ff5f6d' }
  },
  {
    id: 't3',
    title: '雾中列车',
    artist: '周叙',
    album: '慢车',
    duration: 281,
    src: SAMPLE(3),
    cover: { from: '#7dd3fc', to: '#3b82f6' }
  },
  {
    id: 't4',
    title: '凌晨四点的海',
    artist: '苏晚',
    album: '潮汐笔记',
    duration: 264,
    src: SAMPLE(4),
    cover: { from: '#22d3ee', to: '#0f766e' },
    lyrics: `[00:00.00]凌晨四点的海
[00:14.00]演唱：苏晚
[00:22.00]潮水退去以后
[00:31.00]沙滩上留下谁的脚印
[00:40.00]我把心事写成信
[00:49.00]放进一只空瓶子
[00:58.00]如果它漂到你那里
[01:07.00]请不要太早打开
[01:16.00]让海替我保留
[01:25.00]这点笨拙的勇敢
[01:34.00]（间奏）
[02:14.00]如果它漂到你那里
[02:23.00]请不要太早打开
[02:32.00]让海替我保留
[02:41.00]这点笨拙的勇敢`
  },
  {
    id: 't5',
    title: '城市雨季',
    artist: '何洛',
    album: '水泥森林',
    duration: 245,
    src: SAMPLE(5),
    cover: { from: '#a8b3c7', to: '#475569' }
  },
  {
    id: 't6',
    title: '星河入梦',
    artist: '顾南',
    album: '失重',
    duration: 233,
    src: SAMPLE(6),
    cover: { from: '#a78bfa', to: '#ec4899' }
  },
  {
    id: 't7',
    title: '逆光而行',
    artist: '白栎',
    album: '正午',
    duration: 258,
    src: SAMPLE(7),
    cover: { from: '#fbbf24', to: '#f97316' },
    lyrics: `[00:00.00]逆光而行
[00:12.00]演唱：白栎
[00:20.00]挡在眼前的从来不是光
[00:29.00]是我自己不肯往前走
[00:38.00]把影子踩在脚下
[00:47.00]才发现天有多高
[00:56.00]逆着光 也要睁开眼
[01:05.00]看清楚想要的是什么
[01:14.00]就算走得慢一点
[01:23.00]也不回头
[01:32.00]（间奏）
[02:02.00]逆着光 也要睁开眼
[02:11.00]看清楚想要的是什么
[02:20.00]就算走得慢一点
[02:29.00]也不回头`
  },
  {
    id: 't8',
    title: '旧巷口的猫',
    artist: '沈岸',
    album: '傍晚六点',
    duration: 219,
    src: SAMPLE(8),
    cover: { from: '#f9a8d4', to: '#c084fc' }
  },
  {
    id: 't9',
    title: '无声告白',
    artist: '温言',
    album: '未寄出',
    duration: 271,
    src: SAMPLE(9),
    cover: { from: '#67e8f9', to: '#818cf8' }
  },
  {
    id: 't10',
    title: '风起时见',
    artist: '江屿',
    album: '长夏',
    duration: 247,
    src: SAMPLE(10),
    cover: { from: '#4ade80', to: '#0ea5e9' },
    lyrics: `[00:00.00]风起时见
[00:14.00]演唱：江屿
[00:24.00]你说等风起的时候
[00:33.00]就回来看看这片原野
[00:42.00]麦子熟了又黄
[00:51.00]路边的槐树长高了
[01:00.00]我把约定折成纸飞机
[01:09.00]交给每年夏天的风
[01:18.00]如果你刚好听见
[01:27.00]就跟着它走吧
[01:36.00]（间奏）
[02:16.00]我把约定折成纸飞机
[02:25.00]交给每年夏天的风
[02:34.00]如果你刚好听见
[02:43.00]就跟着它走吧`
  }
]

export const playlists: Playlist[] = [
  {
    id: 'p1',
    name: '每日推荐',
    desc: '根据你的口味生成 · 每天 6:00 更新',
    cover: { from: '#a78bfa', to: '#f472b6' },
    trackIds: ['t1', 't6', 't4', 't9', 't10', 't2']
  },
  {
    id: 'p2',
    name: '深夜电台',
    desc: '凌晨两点的城市，只剩耳机和心跳',
    cover: { from: '#312e81', to: '#0ea5e9' },
    trackIds: ['t1', 't9', 't4', 't5', 't3']
  },
  {
    id: 'p3',
    name: '通勤轻快',
    desc: '在早高峰里保持一点好心情',
    cover: { from: '#fbbf24', to: '#fb7185' },
    trackIds: ['t2', 't7', 't8', 't10', 't6']
  },
  {
    id: 'p4',
    name: '专注时刻',
    desc: '没有歌词的纯音乐，写代码刚刚好',
    cover: { from: '#2dd4bf', to: '#2563eb' },
    trackIds: ['t3', 't5', 't8', 't2', 't6']
  },
  {
    id: 'p5',
    name: '城市漫游',
    desc: '戴上耳机，把街道听成电影',
    cover: { from: '#f472b6', to: '#7c3aed' },
    trackIds: ['t5', 't8', 't2', 't7']
  },
  {
    id: 'p6',
    name: '雨夜爵士',
    desc: '一杯热的，一首慢的',
    cover: { from: '#64748b', to: '#1e293b' },
    trackIds: ['t4', 't3', 't9', 't1']
  }
]

export function getTrackById(id: string): Track | undefined {
  return tracks.find((track) => track.id === id)
}

export function getPlaylistById(id: string): Playlist | undefined {
  return playlists.find((playlist) => playlist.id === id)
}
