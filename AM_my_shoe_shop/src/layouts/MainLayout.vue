<template>
  <div class="dashboard-container">
    <Sidebar :collapsed="sidebarCollapsed" @navigate="onNavigate" />
    <main :class="['main-content', sidebarCollapsed ? 'expanded' : '']" id="mainContent">
      <Topbar
        :theme="currentTheme"
        @toggleSidebar="toggleSidebar"
        @toggleTheme="toggleTheme"
        @search="onSearch"
      />
      <div class="content-area">
        <router-view />
      </div>

      <Notification ref="notifier" />
    </main>
  </div>
</template>

<script>
import Sidebar from '../components/Sidebar.vue';
import Topbar from '../components/Topbar.vue';
import Notification from '../components/Notification.vue';

export default {
  components: { Sidebar, Topbar, Notification },
  data() {
    return {
      sidebarCollapsed: false,
      currentTheme: 'light'
    };
  },
  mounted() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    this.setTheme(savedTheme);
    const savedColor = localStorage.getItem('primaryColor') || '6366f1';
    document.documentElement.style.setProperty('--primary-color', `#${savedColor}`);
  },
  mounted() {
  // existing code...
  window.addEventListener('app-notify', (e) => {
    const msg = e?.detail?.msg;
    if (msg && this.$refs.notifier) {
      this.$refs.notifier.show(msg);
      }
    });
  },
  unmounted() {
    window.removeEventListener('app-notify');
  },

  methods: {
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed;
    },
    toggleTheme() {
      const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
      this.setTheme(newTheme);
    },
    setTheme(theme) {
      this.currentTheme = theme;
      if (theme === 'dark') document.body.setAttribute('data-theme', 'dark');
      else document.body.removeAttribute('data-theme');
      localStorage.setItem('theme', theme);
    },
    onNavigate(page) {
      this.$router.push({ name: page });
      if (window.innerWidth <= 768) this.sidebarCollapsed = true;
    },
    onSearch(term) {
      // emit or handle search globally
      this.$emit('search', term);
    },
    notify(msg) {
      this.$refs.notifier.show(msg);
    }
  }
};
</script>
