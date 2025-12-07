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
        <TableContainer>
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
              <tr v-for="order in orders" :key="order.id_order">
                <td>{{ order.id_order }}</td>
                <td>{{ order.customer_name }}</td>
                <td>{{ order.sku }}</td>
                <td>{{ order.quantity }}</td>
                <td>{{ order.size_order }}</td>
                <td>฿{{ order.amount }}</td>
                <td>{{ order.address }}</td>
                <td>{{ formatDate(order.date_order) }}</td>
              </tr>
            </tbody>
          </table>
        </TableContainer>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import TableContainer from '../components/TableContainer.vue';

export default {
  components: { TableContainer },
  setup() {
    const orders = ref([]);

    const fetchOrders = async () => {
      try {
        const res = await axios.get('http://localhost:3002/api/orders');
        orders.value = res.data;
      } catch (err) {
        console.error(err);
      }
    };

    const formatDate = (dateStr) => {
      const d = new Date(dateStr);
      return d.toLocaleDateString() + ' ' + d.toLocaleTimeString();
    };

    onMounted(fetchOrders);

    return { orders, formatDate };
  }
};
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
</style>
