<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">ลูกค้า</h1>
      <p class="page-subtitle">จัดการข้อมูลลูกค้า ดูรายละเอียด และที่อยู่จัดส่ง</p>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">รายการลูกค้า</h3>
      </div>
      <div class="card-body">
        <!-- แสดงสถานะกำลังโหลด -->
        <div v-if="loading" class="loading-state">
          กำลังโหลดข้อมูล...
        </div>

        <!-- แสดงเมื่อเกิด error -->
        <div v-else-if="errorMessage" class="error-state">
          {{ errorMessage }}
        </div>

        <!-- แสดงตารางเมื่อมีข้อมูล -->
        <TableContainer v-else>
          <table class="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>ชื่อผู้ใช้</th>
                <th>Email</th>
                <th>เบอร์โทร</th>
                <th>ที่อยู่</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in customers" :key="c.id_customer">
                <td>{{ c.id_customer }}</td>
                <td>{{ c.username }}</td>
                <td>{{ c.email }}</td>
                <td>{{ c.phone || '-' }}</td>
                <td>{{ c.address || '-' }}</td>
              </tr>
              <tr v-if="customers.length === 0">
                <td colspan="5" style="text-align: center;">ไม่พบข้อมูลลูกค้า</td>
              </tr>
            </tbody>
          </table>
        </TableContainer>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import TableContainer from "../components/TableContainer.vue";
// ดึงฟังก์ชัน getCustomers จาก backend/server.ts
import { getCustomers } from "../../backend/server";

const customers = ref([]);
const loading = ref(true);
const errorMessage = ref("");

onMounted(async () => {
  try {
    loading.value = true;
    customers.value = await getCustomers();
  } catch (err) {
    console.error("❌ Error fetching customers:", err);
    errorMessage.value = "ไม่สามารถดึงข้อมูลลูกค้าได้";
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.table {
  width: 100%;
  border-collapse: collapse;
}
.table th, .table td {
  padding: 8px 12px;
  border-bottom: 1px solid #eee;
}
.loading-state, .error-state {
  text-align: center;
  padding: 20px;
  color: #666;
}
.error-state {
  color: #e53e3e;
}
</style>