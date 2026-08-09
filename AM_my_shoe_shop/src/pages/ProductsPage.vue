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

      <!-- แสดงสถานะกำลังโหลด -->
      <div v-if="loading" class="loading-state">
        กำลังโหลดข้อมูล...
      </div>

      <!-- แสดงเมื่อเกิด error -->
      <div v-else-if="errorMessage" class="error-state">
        {{ errorMessage }}
      </div>

      <div v-else class="table-container">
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
                <!-- แก้ไขการเรียกใช้ฟังก์ชัน getImageUrl เพื่อดึง Public URL จาก Supabase -->
                <img 
                  :src="getImageUrl(p.img)" 
                  class="product-image" 
                  alt="Product Image"
                />
              </td>
              <td>{{ p.name_product }}</td>
              <td>{{ p.sku }}</td>
              <td>฿{{ Number(p.price || 0).toLocaleString() }}</td>
              <td>
                <button class="btn btn-sm btn-warning" @click="openEdit(p)">แก้ไข</button>
                <button class="btn btn-sm btn-danger" @click="handleDelete(p.id_product)">ลบ</button>
              </td>
            </tr>
            <tr v-if="products.length === 0">
              <td colspan="5" style="text-align: center;">ไม่พบข้อมูลสินค้า</td>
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
import ProductModal from "../components/ProductModal.vue";
import { 
  getProducts, 
  addProduct, 
  updateProduct, 
  deleteProduct 
} from "../../backend/server";

const products = ref([]);
const showModal = ref(false);
const editingProduct = ref(null);
const loading = ref(true);
const errorMessage = ref("");

// ฟังก์ชันแปลงชื่อไฟล์ให้กลายเป็น Supabase Storage Public URL
const getImageUrl = (imageName) => {
  if (!imageName) return 'https://via.placeholder.com/60?text=No+Image';

  // กรณีเป็น URL สมบูรณ์อยู่แล้ว (https://...)
  if (imageName.startsWith('http://') || imageName.startsWith('https://')) {
    return imageName;
  }

  // กรณีเก็บเป็นชื่อไฟล์ ให้ต่อ URL ของ Supabase Bucket
  const cleanName = imageName.replace(/^\/+/, '');
  const SUPABASE_URL = "https://lmppwzjswgirxgpoonly.supabase.co";
  const BUCKET_NAME = "product-images";

  return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET_NAME}/${cleanName}`;
};

const fetchProducts = async () => {
  try {
    loading.value = true;
    products.value = await getProducts();
  } catch (err) {
    console.error("❌ Error fetching products:", err);
    errorMessage.value = "ไม่สามารถดึงข้อมูลสินค้าได้";
  } finally {
    loading.value = false;
  }
};

onMounted(() => fetchProducts());

const openAdd = () => {
  editingProduct.value = null;
  showModal.value = true;
};

const openEdit = (p) => {
  editingProduct.value = { ...p };
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};

const saveProduct = async (productData) => {
  try {
    if (productData.id_product) {
      await updateProduct(productData.id_product, productData);
    } else {
      await addProduct(productData);
    }
    await fetchProducts();
    showModal.value = false;
  } catch (err) {
    console.error("❌ Error saving product:", err);
    alert(`บันทึกไม่สำเร็จ: ${err.message || 'โปรดตรวจสอบข้อมูลอีกครั้ง'}`);
  }
};

const handleDelete = async (id) => {
  if (confirm("คุณต้องการลบสินค้านี้หรือไม่?")) {
    try {
      await deleteProduct(id);
      await fetchProducts();
    } catch (err) {
      console.error("❌ Error deleting product:", err);
      alert("ไม่สามารถลบสินค้าได้");
    }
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
  width: 60px;
  object-fit: cover;
  border-radius: 4px;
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