<template>
  <div class="profile-menu" @click="toggle">
    <div class="profile-avatar">A</div>
    <div class="name">Admin</div>
    
  </div>
</template>

<script>
export default {
  name: 'ProfileMenu',
  data() { return { open: false }; },
  methods: {
    toggle() { this.open = !this.open; },
    goto(p) { this.open = false; alert('ไปที่: ' + p); },
    logout() { this.open = false; alert('ออกจากระบบเรียบร้อย'); }
  },
  mounted() {
    document.addEventListener('click', (e) => {
      if (!this.$el.contains(e.target)) this.open = false;
    });
  }
};
</script>

<style scoped>
.profile-menu { position:relative; display:flex; align-items:center; gap:8px; cursor:pointer; }
.avatar { width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; background:#eef2ff; }
.dropdown { position:absolute; right:0; top:48px; background:white; border-radius:8px; box-shadow:0 6px 18px rgba(0,0,0,0.08); min-width:160px; overflow:hidden; }
.dropdown-item { padding:10px 12px; display:block; cursor:pointer; border-bottom:1px solid rgba(0,0,0,0.04); }
.dropdown-item:last-child { border-bottom:0; }
.dropdown-item:hover { background:rgba(0,0,0,0.02); }
.name { font-size:14px; font-weight:600; }
</style>
