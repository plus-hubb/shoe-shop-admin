<template>
  <div class="theme-toggle">
    <label class="switch">
      <input type="checkbox" :checked="isDark" @change="toggle" />
      <span class="slider"></span>
    </label>
    <span class="label-text">{{ isDark ? 'Dark' : 'Light' }}</span>
  </div>
</template>

<script>
export default {
  name: 'ThemeToggle',
  props: {
    modelValue: { type: String, default: 'light' }
  },
  computed: {
    isDark: {
      get() { return this.modelValue === 'dark'; },
      set(v) { this.$emit('update:modelValue', v ? 'dark' : 'light'); }
    }
  },
  methods: {
    toggle(e) {
      const v = e.target.checked;
      this.$emit('update:modelValue', v ? 'dark' : 'light');
    }
  }
};
</script>

<style scoped>
.theme-toggle { display:flex; align-items:center; gap:8px; }
.switch { position:relative; width:46px; height:26px; display:inline-block; }
.switch input { opacity:0; width:0; height:0; }
.slider {
  position:absolute; cursor:pointer; top:0; left:0; right:0; bottom:0;
  background:#ccc; transition:.2s; border-radius:26px;
}
.slider:before {
  position:absolute; content:""; height:20px; width:20px; left:3px; top:3px; background:white; border-radius:50%; transition:.2s;
}
input:checked + .slider { background:var(--primary-color, #6366f1); }
input:checked + .slider:before { transform:translateX(20px); }
.label-text { font-size:14px; color:var(--text-primary); }
</style>
