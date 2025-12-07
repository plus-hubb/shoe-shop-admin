<template>
  <table class="table">
    <thead>
      <tr>
        <th>ชื่อ</th><th>อีเมล</th><th>โทร</th><th>ยอดใช้จ่าย</th><th>สถานะ</th><th>จัดการ</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="c in customers" :key="c.id">
        <td><strong>{{ c.name }}</strong></td>
        <td>{{ c.email }}</td>
        <td>{{ c.phone }}</td>
        <td>฿{{ c.totalSpent.toLocaleString() }}</td>
        <td><span class="status-badge">{{ c.status === 'active' ? 'ใช้งาน' : 'ไม่ใช้งาน' }}</span></td>
        <td>
          <button class="btn btn-outline btn-sm" @click="$emit('edit', c)">แก้ไข</button>
          <button class="btn btn-danger btn-sm" @click="$emit('delete', c.id)">ลบ</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script>
export default {
  name: 'CustomersTable',
  props: { customers: { type: Array, default: () => [] } }
};
</script>

<style scoped>
.table td button { margin-right:6px; }
</style>
