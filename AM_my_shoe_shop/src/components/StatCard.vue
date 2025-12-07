<template>
  <div class="stat-card">
    <div class="stat-header">
      <span class="stat-title">{{ title }}</span>
      <div class="stat-icon"><i class="fa-solid fa-dollar-sign"></i></div>
    </div>
    <div class="stat-value">{{ value }}</div>
    <div :class="['stat-change', change.startsWith('+') ? 'positive' : 'negative']">
      <span>{{ change }}</span>
    </div>
  </div>
</template>

<script>
export default {
  props: { title: String, value: String, change: String }
};
</script>
