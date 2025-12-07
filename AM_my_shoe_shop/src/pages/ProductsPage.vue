<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">จัดการสินค้า</h1>
      <p class="page-subtitle">เพิ่ม แก้ไข และจัดการสินค้าทั้งหมด</p>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">รายการสินค้า</h3>
        <button class="btn btn-primary" @click="openAdd">+ เพิ่มสินค้าใหม่</button>
      </div>

      <div class="table-container">
        <table class="table">
          <thead>
            <tr>
              <th>รูปภาพ</th>
              <th>ชื่อสินค้า</th>
              <th>SKU</th>
              <th>ราคา</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in products" :key="p.id_product">
              <td>
                <img :src="`http://localhost:3002/upload/${p.img}`" class="product-image" />
              </td>
              <td>{{ p.name_product }}</td>
              <td>{{ p.sku }}</td>
              <td>฿{{ Number(p.price).toLocaleString() }}</td>
              <td>
                <button class="btn btn-sm btn-warning" @click="openEdit(p)">แก้ไข</button>
                <button class="btn btn-sm btn-danger" @click="deleteProduct(p.id_product)">ลบ</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal สำหรับเพิ่ม/แก้ไขสินค้า -->
    <ProductModal
      :open="showModal"
      :product="editingProduct"
      @close="closeModal"
      @save="saveProduct"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import ProductModal from "../components/ProductModal.vue";

const products = ref([]);
const showModal = ref(false);
const editingProduct = ref(null);

const fetchProducts = async () => {
  const res = await axios.get("http://localhost:3002/api/products");
  products.value = res.data;
};

onMounted(() => fetchProducts());

// เปิด modal เพิ่มสินค้า
const openAdd = () => {
  editingProduct.value = null;
  showModal.value = true;
};

// เปิด modal แก้ไขสินค้า
const openEdit = (p) => {
  editingProduct.value = { ...p };
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};

// บันทึกสินค้า (insert หรือ update)
const saveProduct = async (product) => {
  if (product.id_product) {
    await axios.put(`http://localhost:3002/api/products/${product.id_product}`, product);
  } else {
    await axios.post("http://localhost:3002/api/products", product);
  }
  await fetchProducts();
  showModal.value = false;
};

// ลบสินค้า
const deleteProduct = async (id) => {
  if (confirm("คุณต้องการลบสินค้านี้หรือไม่?")) {
    await axios.delete(`http://localhost:3002/api/products/${id}`);
    await fetchProducts();
  }
};
</script>

<style scoped>
.table-container {
  overflow-x: auto;
}
.table {
  width: 100%;
  border-collapse: collapse;
}
.table th, .table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}
.table th {
  background: #f9f9f9;
}
.product-image {
  max-height: 60px;
  width: auto;
  object-fit: cover;
  border-radius: 4px;
}
</style>
