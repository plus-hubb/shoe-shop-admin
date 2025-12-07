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

    <!-- ✅ ส่วนแสดงข้อมูลแอดมิน -->
    <div class="card" style="margin-top: 20px;">
      <div class="card-header">
        <h3 class="card-title">ข้อมูลแอดมิน</h3>
      </div>
      <div class="card-body">
        <div v-if="admin">
          <p><strong>ชื่อแอดมิน:</strong> {{ admin.admin_name }}</p>
          <p><strong>อีเมล:</strong> {{ admin.email }}</p>
        </div>
        <div v-else>
          <p>กำลังโหลดข้อมูลแอดมิน...</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ThemeToggle from '../components/ThemeToggle.vue';
import ColorPicker from '../components/ColorPicker.vue';
import axios from 'axios';

export default {
  components: { ThemeToggle, ColorPicker },
  data() {
    return {
      theme: localStorage.getItem('theme') || 'light',
      primaryColor: localStorage.getItem('primaryColor') || '#6366f1',
      admin: null
    };
  },
  watch: {
    primaryColor(v) {
      document.documentElement.style.setProperty('--primary-color', v);
    },
    theme(v) {
      if (v === 'dark') document.body.setAttribute('data-theme', 'dark');
      else document.body.removeAttribute('data-theme');
    }
  },
  methods: {
    save() {
      localStorage.setItem('theme', this.theme);
      localStorage.setItem('primaryColor', this.primaryColor.replace('#',''));
      alert('บันทึกการตั้งค่าเรียบร้อย');
    },
    async fetchAdmin() {
      try {
        const res = await axios.get('http://localhost:3002/api/admin');
        this.admin = res.data;
      } catch (err) {
        console.error(err);
      }
    }
  },
  mounted() {
    this.fetchAdmin();
  }
};
</script>

<style scoped>
.form-row { display:flex; gap:12px; align-items:center; }
</style>
