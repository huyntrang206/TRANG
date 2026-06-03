import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},
  layout: {
    title: 'QStack',
  },
  routes: [
    {
      path: '/',
      redirect: '/dashboard',
    },
    {
      name: 'Dashboard',
      path: '/dashboard',
      component: './Dashboard',
    },
    {
      name: 'Bài Viết',
      path: '/home',
      component: './Home',
    },
    {
      name: 'Hỏi Đáp',
      path: '/qa',
      component: './Home',
    },
    {
      name: 'Thảo Luận',
      path: '/discussion',
      component: './Home',
    },
    {
      path: '/post/:id',
      component: './PostDetail',
    },
  ],
  npmClient: 'pnpm',
});
