<template>
  <nav class="sidebar" :class="{ collapsed: collapsed }" id="sidebar">
    <div class="sidebar-header">
      <div class="logo">AD</div>
      <span class="logo-text">Admin Panel</span>
    </div>

    <div class="nav-menu">
      <div v-for="item in items" :key="item.page" class="nav-item" :class="{ active: currentPage===item.page }" @click="navigate(item.page)">
        <a class="nav-link">
          <div class="nav-icon"><i :class="item.icon"></i></div>
          <span>{{ item.label }}</span>
        </a>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  props: { collapsed: { type: Boolean, default: false } },
  data() {
    return {
      currentPage: 'dashboard',
      items: [
        { page: 'dashboard', label: 'Dashboard', icon: 'fa-solid fa-chart-line' },
        { page: 'products', label: 'สินค้า', icon: 'fa-solid fa-box' },
        { page: 'orders', label: 'คำสั่งซื้อ', icon: 'fa-solid fa-cart-shopping' },
        { page: 'customers', label: 'ลูกค้า', icon: 'fa-solid fa-users' },
       // { page: 'analytics', label: 'สถิติ', icon: 'fa-solid fa-chart-pie' },
        { page: 'settings', label: 'ตั้งค่า', icon: 'fa-solid fa-gear' }
      ]
    };
  },
  methods: {
    navigate(page) {
      this.currentPage = page;
      this.$emit('navigate', page);
    }
  }
};
</script>
