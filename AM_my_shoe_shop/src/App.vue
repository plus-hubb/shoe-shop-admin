<template>
  <div id="app-root">
    <!-- router will render MainLayout which already contains Sidebar/Topbar/Notification -->
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App',
  mounted() {
    // Nothing required here — Notification handling is done inside MainLayout,
    // but we still provide a global window event 'app-notify' that MainLayout can listen to.
  }
};
</script>

<style>
/* small reset / background */
:root { --bg: #f8fafc; }
#app-root { min-height:100vh; background: var(--background, #f7fafc); color: var(--text-primary,#111827); -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale; }
</style>
