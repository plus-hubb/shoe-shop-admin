<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">คำสั่งซื้อ</h1>
      <p class="page-subtitle">ดูคำสั่งซื้อทั้งหมด</p>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">คำสั่งซื้อทั้งหมด</h3>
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

        <!-- แสดงตารางคำสั่งซื้อ -->
        <TableContainer v-else>
          <table class="table">
            <thead>
              <tr>
                <th>order_id</th>
                <th>ผู้รับ</th>
                <th>รองเท้า</th>
                <th>จำนวน</th>
                <th>size</th>
                <th>ยอดรวม</th>
                <th>ที่อยู่</th>
                <th>วันที่สั่งซื้อ</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(order, index) in orders" :key="order.id_order || index">
                <td>{{ order.id_order || '-' }}</td>
                <td>{{ order.customer_name || '-' }}</td>
                <td>{{ order.sku || '-' }}</td>
                <td>{{ order.quantity }}</td>
                <td>{{ order.size_order || '-' }}</td>
                <td>฿{{ Number(order.amount || 0).toLocaleString() }}</td>
                <td>{{ order.address || '-' }}</td>
                <td>{{ formatDate(order.date_order) }}</td>
              </tr>
              <tr v-if="orders.length === 0">
                <td colspan="8" style="text-align: center;">ไม่พบข้อมูลคำสั่งซื้อ</td>
              </tr>
            </tbody>
          </table>
        </TableContainer>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import TableContainer from '../components/TableContainer.vue';
// อิมพอร์ตฟังก์ชัน getOrders จาก backend/server.ts
import { getOrders } from '../../backend/server';

const orders = ref([]);
const loading = ref(true);
const errorMessage = ref("");

const fetchOrders = async () => {
  try {
    loading.value = true;
    orders.value = await getOrders();
  } catch (err) {
    console.error("❌ Error fetching orders:", err);
    errorMessage.value = "ไม่สามารถดึงข้อมูลคำสั่งซื้อได้";
  } finally {
    loading.value = false;
  }
};

const formatDate = (dateStr) => {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  return d.toLocaleDateString('th-TH') + ' ' + d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
};

onMounted(fetchOrders);
</script>

<style scoped>
.table {
  width: 100%;
  border-collapse: collapse;
}
.table th, .table td {
  border: 1px solid #ddd;
  padding: 8px;
}
.table th {
  background-color: #f5f5f5;
  text-align: left;
}
.card-header { margin-bottom: 12px; }
.loading-state, .error-state {
  text-align: center;
  padding: 20px;
  color: #666;
}
.error-state {
  color: #e53e3e;
}
</style>