<template>
  <table class="table">
    <thead>
      <tr>
        <th>รหัส</th><th>ลูกค้า</th><th>สินค้า</th><th>จำนวน</th><th>ยอดรวม</th><th>สถานะ</th><th>วันที่</th><th>จัดการ</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="o in orders" :key="o.id">
        <td><strong>{{ o.id }}</strong></td>
        <td>{{ o.customer }}</td>
        <td>{{ o.products }}</td>
        <td>{{ o.quantity }}</td>
        <td>฿{{ o.total.toLocaleString() }}</td>
        <td><span class="status-badge">{{ statusText(o.status) }}</span></td>
        <td>{{ formatDate(o.date) }}</td>
        <td>
          <!-- <button class="btn btn-outline btn-sm" @click="$emit('view', o)">ดู</button> -->
          <select class="form-control form-control-sm status-select" v-model="localStatus[o.id]" @change="changeStatus(o.id)">
            <option value="pending">รอดำเนินการ</option>
            <option value="processing">กำลังดำเนินการ</option>
            <option value="shipped">จัดส่งแล้ว</option>
            <option value="completed">สำเร็จ</option>
          </select>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script>
export default {
  name: 'OrdersTable',
  props: { orders: { type: Array, default: () => [] } },
  data() { return { localStatus: {} }; },
  mounted() {
    this.orders.forEach(o => { this.$setLocalStatus(o.id, o.status || 'pending'); });
  },
  watch: {
    orders: {
      handler(newV) { newV.forEach(o => { if (!(o.id in this.localStatus)) this.$setLocalStatus(o.id, o.status || 'pending'); }); },
      deep: true
    }
  },
  methods: {
    $setLocalStatus(id, val) { this.$set ? this.$set(this.localStatus, id, val) : (this.localStatus = { ...this.localStatus, [id]: val }); },
    changeStatus(id) {
      const s = this.localStatus[id];
      this.$emit('updateStatus', { id, status: s });
    },
    statusText(s) {
      const map = { pending: 'รอดำเนินการ', processing: 'กำลังดำเนินการ', shipped: 'จัดส่งแล้ว', completed: 'สำเร็จ' };
      return map[s] || s;
    },
    formatDate(d) { try { return new Date(d).toLocaleDateString('th-TH'); } catch(e){ return d; } }
  }
};
</script>

<style scoped>
.form-control-sm { min-width:120px; display:inline-block; margin-left:8px; }
</style>
