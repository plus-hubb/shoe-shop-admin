<template>
  <div class="card">
    <div v-if="$slots.title" class="card-header">
      <h3 class="card-title"><slot name="title" /></h3>
      <div class="card-actions"><slot name="actions" /></div>
    </div>
    <div class="card-body">
      <slot name="body">
        <slot />
      </slot>
    </div>
  </div>
</template>

<script>
export default { name: 'Card' };
</script>

<style scoped>
.card { background:var(--card-bg,#fff); border-radius:12px; padding:16px; box-shadow:var(--shadow, 0 4px 10px rgba(0,0,0,0.04)); margin-bottom:16px; }
.card-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; }
.card-title { font-weight:700; font-size:16px; }
.card-body { padding-top:4px; }
.card-actions { display:flex; gap:8px; }
</style>
