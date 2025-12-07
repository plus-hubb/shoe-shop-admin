<template>
  <div class="search-box">
    <input type="text" class="search-input" v-model="q" placeholder="ค้นหา..." @input="onInput" />
    <div class="search-icon"><i class="fa-solid fa-magnifying-glass"></i></div>
  </div>
</template>

<script>
export default {
  data(){ return { q: '' }; },
  methods: {
    onInput() {
      this.$emit('search', this.q);
    }
  }
};
</script>
