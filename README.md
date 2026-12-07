# MUSE · 音乐播放器

一个用 **Vue 3 + TypeScript + Vite** 写的 PC 端听歌软件，带完整的播放器逻辑和一套暗色玻璃质感界面。

## 运行

```bash
cd music-player
npm install
npm run dev
```

浏览器会自动打开 http://localhost:5173 。

其他命令：

```bash
npm run build      # 类型检查 + 生产构建
npm run preview    # 预览 dist 产物
npm run type-check # 只做 TS 类型检查
```

## 功能

- **播放控制**：播放 / 暂停、上一首 / 下一首、进度条拖动、音量调节、静音
- **播放模式**：顺序播放、单曲循环、随机播放，会记住上次选择
- **三种视图**：发现音乐、歌单详情、我的收藏、本地音乐（基于 vue-router hash 模式）
- **歌词面板**：按时间轴滚动、当前行高亮、点歌词跳转播放位置
- **播放列表**：查看队列、点击切歌、单曲移除、一键清空
- **搜索**：顶部搜索框实时匹配歌名 / 歌手 / 专辑，回车播放第一条
- **收藏**：心形按钮收藏，写入 localStorage，刷新不丢
- **本地音乐**：拖拽或选择 mp3 / flac / wav / m4a，按「歌手 - 歌名」自动解析文件名，文件不会上传
- **快捷键**：`空格` 播放/暂停，`←` `→` 快退/快进 5 秒，`↑` `↓` 调音量，`N` 下一首，`B` 上一首，`L` 歌词面板

## 技术要点

| 部分 | 说明 |
| --- | --- |
| 状态管理 | Pinia `setup store`，封装原生 `Audio` 对象与全部播放逻辑 |
| 类型 | 全量 TS：`Track` / `Playlist` / `PlayMode` / `LyricLine` |
| 路由 | vue-router，路由懒加载 + hash 模式（静态托管无需服务端配置） |
| 样式 | 原生 CSS 变量 + 组件 scoped style，无 UI 框架依赖 |
| 歌词 | 自写 LRC 解析器（`utils/format.ts`），支持 `[mm:ss.xx]` 时间戳 |
| 封面 | 用 CSS 渐变动态生成，不依赖任何外部图片 |

## 目录结构

```
music-player/
├── index.html
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── main.ts
    ├── App.vue                 # 整体布局 + 全局快捷键
    ├── styles/main.css         # 设计变量与通用样式
    ├── types/music.ts          # 领域类型
    ├── data/tracks.ts          # 演示曲库、歌单、LRC 歌词
    ├── utils/format.ts         # 时间格式化、LRC 解析、封面渐变
    ├── stores/player.ts        # 播放器核心 store
    ├── router/index.ts
    ├── components/
    │   ├── AppSidebar.vue
    │   ├── AppTopbar.vue
    │   ├── PlayerBar.vue
    │   ├── TrackList.vue
    │   ├── PlaylistCard.vue
    │   ├── CoverArt.vue
    │   ├── RangeSlider.vue
    │   ├── LyricsPanel.vue
    │   └── QueuePanel.vue
    └── views/
        ├── DiscoverView.vue
        ├── PlaylistView.vue
        ├── LikedView.vue
        └── LocalView.vue
```

## 关于演示音频

演示曲目使用 SoundHelix 的公开示例曲（算法生成的纯音乐），需要联网才能试听，曲名与歌手为虚构内容。
断网或加载失败时播放器会给出提示，此时可以直接「导入本地音乐」，播放走 `URL.createObjectURL`，完全离线。
