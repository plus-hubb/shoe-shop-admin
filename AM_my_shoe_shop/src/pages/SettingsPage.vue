<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">การตั้งค่า</h1>
      <p class="page-subtitle">ปรับแต่งธีม สี และการตั้งค่าทั่วไปของระบบ</p>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">ธีมและสี</h3>
      </div>
      <div class="card-body">
        <div class="form-row">
          <label class="form-label">โหมดธีม</label>
          <ThemeToggle v-model="theme" />
        </div>

        <div class="form-row" style="margin-top:12px;">
          <label class="form-label">สีหลัก</label>
          <ColorPicker v-model="primaryColor" />
        </div>

        <div style="margin-top:16px;">
          <button class="btn btn-primary" @click="save">บันทึกการตั้งค่า</button>
        </div>
      </div>
    </div>

    <!-- ส่วนแสดงข้อมูลแอดมิน -->
    <div class="card" style="margin-top: 20px;">
      <div class="card-header">
        <h3 class="card-title">ข้อมูลแอดมิน</h3>
      </div>
      <div class="card-body">
        <div v-if="admin">
          <p><strong>ชื่อแอดมิน:</strong> {{ admin.admin_name }}</p>
          <p><strong>อีเมล:</strong> {{ admin.email }}</p>
        </div>
        <div v-else-if="loading">
          <p>กำลังโหลดข้อมูลแอดมิน...</p>
        </div>
        <div v-else>
          <p>ไม่พบข้อมูลแอดมิน</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import ThemeToggle from '../components/ThemeToggle.vue';
import ColorPicker from '../components/ColorPicker.vue';
// อิมพอร์ต client ของ Supabase จาก backend/server.ts
import { supabase } from '../../backend/server';

const theme = ref(localStorage.getItem('theme') || 'light');
const primaryColor = ref(localStorage.getItem('primaryColor') || '#6366f1');
const admin = ref(null);
const loading = ref(true);

// Watchers สำหรับเปลี่ยน CSS Variable และ attribute ของ Dark Mode
watch(primaryColor, (v) => {
  document.documentElement.style.setProperty('--primary-color', v);
}, { immediate: true });

watch(theme, (v) => {
  if (v === 'dark') document.body.setAttribute('data-theme', 'dark');
  else document.body.removeAttribute('data-theme');
}, { immediate: true });

const save = () => {
  localStorage.setItem('theme', theme.value);
  localStorage.setItem('primaryColor', primaryColor.value.replace('#', ''));
  alert('บันทึกการตั้งค่าเรียบร้อย');
};

// ดึงข้อมูล Admin จาก Supabase
const fetchAdmin = async () => {
  try {
    loading.value = true;
    
    // 1. ดึง User จากระบบ Auth ของ Supabase ก่อน
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      admin.value = {
        admin_name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'Admin',
        email: user.email
      };
    } else {
      // 2. ถ้าไม่ได้ใช้ Auth แต่มีตาราง admin ใน Database
      const { data, error } = await supabase.from('admin').select('*').limit(1).single();
      if (!error && data) {
        admin.value = data;
      }
    }
  } catch (err) {
    console.error("❌ Error fetching admin info:", err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchAdmin();
});
</script>

<style scoped>
.form-row { 
  display: flex; 
  gap: 12px; 
  align-items: center; 
}
</style>