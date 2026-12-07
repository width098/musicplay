import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'discover',
      component: () => import('@/views/DiscoverView.vue'),
      meta: { title: '发现音乐' }
    },
    {
      path: '/playlist/:id',
      name: 'playlist',
      component: () => import('@/views/PlaylistView.vue'),
      meta: { title: '歌单' }
    },
    {
      path: '/liked',
      name: 'liked',
      component: () => import('@/views/LikedView.vue'),
      meta: { title: '我的收藏' }
    },
    {
      path: '/local',
      name: 'local',
      component: () => import('@/views/LocalView.vue'),
      meta: { title: '本地音乐' }
    },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior: () => ({ top: 0 })
})

router.afterEach((to) => {
  const title = (to.meta.title as string | undefined) ?? '音乐'
  document.title = `${title} · MUSE`
})

export default router
