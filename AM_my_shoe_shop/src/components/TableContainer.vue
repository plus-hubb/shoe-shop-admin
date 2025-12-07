<template>
  <div class="table-wrapper">
    <slot />
  </div>
</template>

<script>
export default {
  name: 'TableContainer'
};
</script>

<style scoped>
.table-wrapper {
  overflow-x: auto;
  border-radius: 8px;
  border: 1px solid rgba(0,0,0,0.06);
  padding: 8px;
  background: var(--card-bg, #fff);
}
.table { width:100%; border-collapse:collapse; }
.table th, .table td { padding:10px 12px; text-align:left; border-bottom:1px solid rgba(0,0,0,0.04); }
.status-badge { padding:6px 10px; border-radius:999px; background:#eef2ff; color:#3730a3; font-weight:600; font-size:13px; }
</style>
