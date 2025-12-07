<template>
  <div class="notification-wrapper" style="position:fixed; top:20px; right:20px; z-index:3000;">
    <div v-for="(n, i) in notifications" :key="i" class="notify" style="margin-bottom:8px;">
      {{ n }}
    </div>
  </div>
</template>

<script>
export default {
  data(){ return { notifications: [] }; },
  methods: {
    show(msg) {
      this.notifications.push(msg);
      setTimeout(()=>{ this.notifications.shift(); }, 3000);
    }
  }
};
</script>

<style scoped>
.notify {
  background: var(--accent-color);
  color: white;
  padding: 12px 20px;
  border-radius: 8px;
  box-shadow: var(--shadow-lg);
}
</style>
