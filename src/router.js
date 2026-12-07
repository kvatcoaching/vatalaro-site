import HomePage from '@/components/HomePage.vue';
import AboutPage from '@/components/AboutPage.vue';
import ContactPage from '@/components/ContactPage.vue';
import ExecutiveCoaching from '@/components/ExecutiveCoaching.vue';
import ForTeamsPage from '@/components/ForTeamsPage.vue';
import SpeakingPage from '@/components/SpeakingPage.vue';

// One entry per page on the site.
export const routes = [
  { path: '/', component: HomePage },
  { path: '/about', component: AboutPage },
  { path: '/contact', component: ContactPage },
  { path: '/work-with-me', component: ExecutiveCoaching },
  { path: '/organizations', component: ForTeamsPage },
  { path: '/speaking', component: SpeakingPage },
];
