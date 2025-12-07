<template>
  <table class="table">
    <thead>
      <tr><th>รหัสคำสั่งซื้อ</th><th>ลูกค้า</th><th>จำนวน</th><th>ยอดรวม</th><th>สถานะ</th><th>วันที่</th></tr>
    </thead>
    <tbody>
      <tr v-for="order in recentOrders" :key="order.id">
        <td><strong>{{ order.id }}</strong></td>
        <td>{{ order.customer }}</td>
        <td>{{ order.quantity }}</td>
        <td>฿{{ order.total.toLocaleString() }}</td>
        <td><span class="status-badge">{{ statusText(order.status) }}</span></td>
        <td>{{ format(order.date) }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script>
import { sampleData } from '../stores/sampleData';
export default {
  data(){ return { recentOrders: sampleData.orders.slice(0,5) }; },
  methods: {
    statusText(s){ const map={pending:'รอดำเนินการ', processing:'กำลังดำเนินการ', shipped:'จัดส่งแล้ว', completed:'สำเร็จ'}; return map[s]||s; },
    format(d){ return new Date(d).toLocaleDateString('th-TH',{year:'numeric',month:'short',day:'numeric'}); }
  }
};
</script>
