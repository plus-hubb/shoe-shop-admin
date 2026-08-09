<script setup>
import { ref, onMounted } from 'vue';
import StatCard from '../components/StatCard.vue';
// นำเข้าฟังก์ชันดึงข้อมูล Dashboard จาก Supabase (ปรับ path ให้ตรงกับไฟล์ของคุณ)
import { 
  getTotalCustomers, 
  getTotalShoes, 
  getTotalOrders, 
  getTotalOrderPrice 
} from '../../backend/server';

const totalCustomers = ref("กำลังโหลด...");
const totalShoe = ref("กำลังโหลด...");
const totalUnitorder = ref("กำลังโหลด...");
const totalPriceorder = ref("กำลังโหลด...");

// ฟังก์ชันจัดรูปแบบตัวเลข (เพิ่มคอมม่าและทศนิยม)
const formatNumber = (num) => {
  return typeof num === 'number' ? num.toLocaleString() : num;
};

onMounted(async () => {
  try {
    // ดึงข้อมูลพร้อมกันแบบ Parallel เพื่อประสิทธิภาพสูงสุด
    const [customers, shoes, orders, price] = await Promise.all([
      getTotalCustomers(),
      getTotalShoes(),
      getTotalOrders(),
      getTotalOrderPrice()
    ]);

    totalCustomers.value = formatNumber(customers);
    totalShoe.value = formatNumber(shoes);
    totalUnitorder.value = formatNumber(orders);
    totalPriceorder.value = formatNumber(price);

  } catch (err) {
    console.error("❌ Error fetching dashboard stats:", err);
    totalCustomers.value = "Error";
    totalShoe.value = "Error";
    totalUnitorder.value = "Error";
    totalPriceorder.value = "Error";
  }
});
</script>
<template>
  <div class="stats-grid">
    <StatCard title="ยอดขายรวม" :value="totalPriceorder" change="บาท" />
    <StatCard title="จำนวนคำสั่งซื้อ" :value="totalUnitorder" change="รายการ" />
    <StatCard title="จำนวนลูกค้า" :value="totalCustomers" change="คน" />
    <StatCard title="จำนวนเเบบรองเท้า" :value="totalShoe" change="เเบบ" />
  </div>
</template>
