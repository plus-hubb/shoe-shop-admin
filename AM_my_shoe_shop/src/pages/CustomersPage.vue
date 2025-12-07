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
        <TableContainer>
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
            </tbody>
          </table>
        </TableContainer>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import TableContainer from "../components/TableContainer.vue";

const customers = ref([]);

onMounted(async () => {
  try {
    const res = await axios.get("http://localhost:3002/api/customers");
    customers.value = res.data;
  } catch (err) {
    console.error("❌ Error fetching customers:", err);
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
</style>

