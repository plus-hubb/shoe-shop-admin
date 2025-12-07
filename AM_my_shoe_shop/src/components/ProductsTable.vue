<template>
  <table class="table">
    <thead>
      <tr>
        <th>รูปภาพ</th><th>ชื่อสินค้า</th><th>หมวดหมู่</th><th>ราคา</th><th>คงคลัง</th><th>สถานะ</th><th>จัดการ</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="p in products" :key="p.id">
        <td><div style="font-size:24px">{{p.image}}</div></td>
        <td><strong>{{p.name}}</strong></td>
        <td>{{ categoryName(p.category) }}</td>
        <td>฿{{ p.price.toLocaleString() }}</td>
        <td>{{p.stock}}</td>
        <td><span class="status-badge">{{ p.status==='in_stock' ? 'in stock' : 'out of stock' }}</span></td>
        <td>
          <button class="btn btn-outline btn-sm" @click="$emit('edit', p)">แก้ไข</button>
          <button class="btn btn-danger btn-sm" @click="$emit('delete', p.id)">ลบ</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script>
import { sampleData } from '../stores/sampleData';
export default {
  props: { products: { type: Array, default: ()=>sampleData.products } },
  methods: {
    categoryName(c){
      const map = { electronics:'อิเล็กทรอนิกส์', fashion:'แฟชั่น', home:'บ้านและสวน', sports:'กีฬาและออกกำลังกาย', books:'หนังสือ' };
      return map[c] || c;
    }
  }
};
</script>
