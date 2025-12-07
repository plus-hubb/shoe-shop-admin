<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import StatCard from '../components/StatCard.vue';

const totalCustomers = ref("โหลดข้อมูล...");
const totalShoe = ref("โหลดข้อมูล...");
const totalUnitorder = ref("โหลดข้อมูล...");
const totalPriceorder = ref("โหลดข้อมูล...");

onMounted(async () => {
  try {

    // ดึงจำนวนลูกค้า
    const rescustomer = await axios.get("http://localhost:3002/api/customers/total");
    totalCustomers.value = rescustomer.data.total_customers;

    // ดึงจำนวนรองเท้า
    const resshoe = await axios.get("http://localhost:3002/api/shoe/total");
    totalShoe.value = resshoe.data.total_shoe;

    // ดึงจำนวนorder
    const resunitorder = await axios.get("http://localhost:3002/api/unitorder/total");
    totalUnitorder.value = resunitorder.data.total_unitorder;

    // ดึงpriceorder
    const respriceorder = await axios.get("http://localhost:3002/api/priceorder/total");
    totalPriceorder.value = respriceorder.data.total_priceorder;


  } catch (err) {
    console.error(err);
    totalCustomers.value = "Error"; // ถ้าเรียก API ไม่สำเร็จ
    totalShoe.value = "Error"; // ถ้าเรียก API ไม่สำเร็จ
    totalUnitorder.value = "Error"; // ถ้าเรียก API ไม่สำเร็จ
     totalPriceorder.value = "Error"; // ถ้าเรียก API ไม่สำเร็จ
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
