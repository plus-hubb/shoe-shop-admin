<template>
  <header class="header">
    <div class="header-left">
      <!-- <button class="menu-toggle" @click="$emit('toggleSidebar')">☰</button>    //3ปุ่มย่อจอ -->
      <!-- <SearchBox @search="onSearch" />   //แถบค้นหา -->
    </div>
    <div class="header-right">
      <button class="theme-toggle" @click="$emit('toggleTheme')"><i class="fa-solid fa-moon"></i></button>
      <ProfileMenu />
    </div>
  </header>
</template>

<script>
import SearchBox from './SearchBox.vue';
import ProfileMenu from './ProfileMenu.vue';
export default { components: { SearchBox, ProfileMenu }, methods: { onSearch(q){ this.$emit('search', q); } } };
</script>
