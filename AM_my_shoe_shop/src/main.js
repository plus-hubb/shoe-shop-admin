import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import './assets/global.css';

// create app
const app = createApp(App);

// global notify helper (pages can call this.$notify(msg))
app.config.globalProperties.$notify = (msg) => {
  // try to dispatch a DOM CustomEvent that MainLayout Notification component can listen to
  window.dispatchEvent(new CustomEvent('app-notify', { detail: { msg } }));
};

app.use(router);
app.mount('#app');
