import { ViteSSG } from 'vite-ssg';
import App from './App.vue';
import { routes } from './router.js';
import './assets/styles.css';

// ViteSSG builds each page as real HTML at build time (good for search engines)
// and then behaves like a normal single-page app in the browser.
export const createApp = ViteSSG(
  App,
  {
    routes,
    scrollBehavior(to) {
      if (to.hash) return { el: to.hash };
      return { top: 0 };
    },
  }
);
