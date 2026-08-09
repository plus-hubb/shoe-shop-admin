<template>
  <div class="modal" :class="{ active: open }" @click.self="close">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title">{{ editing ? 'แก้ไขสินค้า' : 'เพิ่มสินค้าใหม่' }}</h3>
        <button class="modal-close" @click="close">&times;</button>
      </div>
      <form @submit.prevent="submit">
        <!-- รูปสินค้า -->
        <div class="form-group">
          <label class="form-label">รูปภาพสินค้า</label>
          <input type="file" accept="image/*" @change="onFileChange" />
          <div v-if="form.imagePreview" class="image-preview">
            <img :src="form.imagePreview" style="max-height:80px; margin-top:8px; border-radius:4px;" />
          </div>
        </div>

        <!-- ชื่อสินค้า -->
        <div class="form-group">
          <label class="form-label">ชื่อสินค้า</label>
          <input type="text" class="form-control" v-model="form.name_product" required />
        </div>

        <!-- SKU -->
        <div class="form-group">
          <label class="form-label">SKU</label>
          <input type="text" class="form-control" v-model="form.sku" required />
        </div>

        <!-- ราคา -->
        <div class="form-group">
          <label class="form-label">ราคา (บาท)</label>
          <input type="number" class="form-control" v-model.number="form.price" step="0.01" required />
        </div>

        <!-- Brand -->
        <div class="form-group">
          <label class="form-label">Brand</label>
          <select class="form-control" v-model.number="form.id_brand" required>
            <option v-for="(name, id) in brands" :key="id" :value="Number(id)">{{ name }}</option>
          </select>
        </div>

        <!-- Style -->
        <div class="form-group">
          <label class="form-label">Style</label>
          <select class="form-control" v-model.number="form.id_style" required>
            <option v-for="(name, id) in styles" :key="id" :value="Number(id)">{{ name }}</option>
          </select>
        </div>

        <!-- Sex -->
        <div class="form-group">
          <label class="form-label">เพศ</label>
          <select class="form-control" v-model.number="form.id_sex" required>
            <option v-for="(name, id) in sexs" :key="id" :value="Number(id)">{{ name }}</option>
          </select>
        </div>

        <div class="d-flex gap-2 justify-content-end">
          <button type="button" class="btn btn-outline" @click="close" :disabled="loading">ยกเลิก</button>
          <button type="submit" class="btn btn-primary" :disabled="loading">
            {{ loading ? 'กำลังบันทึก...' : 'บันทึก' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
// นำเข้า uploadImage จาก server.ts โดยตรง ไม่ใช้ Axios ยิงหา Localhost
import { uploadImage } from "../../backend/server";

export default {
  props: {
    open: Boolean,
    product: { type: Object, default: null }
  },
  data() {
    return {
      form: {
        name_product: "",
        sku: "",
        price: 0,
        img: "",
        imagePreview: "",
        id_brand: 1,
        id_style: 1,
        id_sex: 1
      },
      file: null,
      loading: false,
      brands: { 1: "Nike", 2: "Adidas", 3: "Puma", 4: "New Balance", 5: "Converse", 6: "Vans" },
      styles: { 1: "lifestyle", 2: "sport", 3: "run" },
      sexs: { 1: "women", 2: "men", 3: "unisex" }
    };
  },
  computed: {
    editing() {
      return !!this.product?.id_product;
    }
  },
  watch: {
    product: {
      immediate: true,
      handler(n) {
        if (n) {
          this.form = {
            ...n,
            imagePreview: n.img ? this.getImageUrl(n.img) : ""
          };
        } else {
          this.form = {
            name_product: "",
            sku: "",
            price: 0,
            img: "",
            imagePreview: "",
            id_brand: 1,
            id_style: 1,
            id_sex: 1
          };
        }
        this.file = null;
      }
    }
  },
  methods: {
    getImageUrl(imageName) {
      if (!imageName) return "";
      if (imageName.startsWith("http://") || imageName.startsWith("https://")) return imageName;
      const SUPABASE_URL = "https://lmppwzjswgirxgpoonly.supabase.co";
      return `${SUPABASE_URL}/storage/v1/object/public/product-images/${imageName.replace(/^\/+/, '')}`;
    },
    onFileChange(e) {
      this.file = e.target.files[0];
      if (this.file) {
        this.form.imagePreview = URL.createObjectURL(this.file);
      }
    },
    async submit() {
      try {
        this.loading = true;
        let imageName = this.form.img;

        // ถ้ามีไฟล์ใหม่ ให้อัปโหลดตรงขึ้น Supabase Storage ผ่าน uploadImage
        if (this.file) {
          imageName = await uploadImage(this.file);
        }

        const payload = {
          ...this.form,
          img: imageName
        };
        delete payload.imagePreview; // ลบ field preview ก่อนส่งบันทึก

        this.$emit("save", payload);
      } catch (err) {
        console.error("❌ Submit Error:", err);
        alert(`เกิดข้อผิดพลาด: ${err.message || 'ไม่สามารถบันทึกข้อมูลได้'}`);
      } finally {
        this.loading = false;
      }
    },
    close() {
      this.$emit("close");
    }
  }
};
</script>

<style scoped>
.modal {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal.active { display: flex; }
.modal-content {
  background: white;
  padding: 20px;
  border-radius: 6px;
  width: 400px;
  max-height: 90vh;
  overflow-y: auto;
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}
.modal-close {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
}
.form-group { margin-bottom: 12px; }
.form-label { display: block; margin-bottom: 4px; font-weight: 500; }
.form-control {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-sizing: border-box;
}
.d-flex { display: flex; }
.gap-2 { gap: 8px; }
.justify-content-end { justify-content: flex-end; }
</style>