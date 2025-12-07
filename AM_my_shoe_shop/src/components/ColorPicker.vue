<template>
  <div class="color-picker">
    <input type="color" v-model="color" @input="onChange" />
    <input class="hex-input" v-model="hex" @input="onHexInput" />
  </div>
</template>

<script>
export default {
  name: 'ColorPicker',
  props: { modelValue: { type: String, default: '#6366f1' } },
  data() { return { color: this.modelValue, hex: this.modelValue }; },
  watch: {
    modelValue(v) { this.color = v; this.hex = v; }
  },
  methods: {
    onChange() {
      this.hex = this.color;
      this.$emit('update:modelValue', this.color);
    },
    onHexInput() {
      if (/^#([0-9A-Fa-f]{6})$/.test(this.hex)) {
        this.color = this.hex;
        this.$emit('update:modelValue', this.hex);
      }
    }
  }
};
</script>

<style scoped>
.color-picker { display:flex; gap:8px; align-items:center; }
.hex-input { width:110px; padding:6px 8px; border-radius:8px; border:1px solid rgba(0,0,0,0.08); }
</style>
