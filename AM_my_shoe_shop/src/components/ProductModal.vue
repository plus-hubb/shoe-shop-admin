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
          <input type="file" @change="onFileChange" />
  <div v-if="form.imagePreview">
    <img :src="form.imagePreview" style="max-height:80px; margin-top:8px;" />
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
            <option v-for="(name,id) in brands" :key="id" :value="id">{{ name }}</option>
          </select>
        </div>

        <!-- Style -->
        <div class="form-group">
          <label class="form-label">Style</label>
          <select class="form-control" v-model.number="form.id_style" required>
            <option v-for="(name,id) in styles" :key="id" :value="id">{{ name }}</option>
          </select>
        </div>

        <!-- Sex -->
        <div class="form-group">
          <label class="form-label">เพศ</label>
          <select class="form-control" v-model.number="form.id_sex" required>
            <option v-for="(name,id) in sexs" :key="id" :value="id">{{ name }}</option>
          </select>
        </div>

        <div class="d-flex gap-2 justify-content-end">
          <button type="button" class="btn btn-outline" @click="close">ยกเลิก</button>
          <button type="submit" class="btn btn-primary">บันทึก</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
export default {
  props: {
    open: Boolean,
    product: { type: Object, default: null }
  },
  data() {
    return {
      form: this.product
        ? { ...this.product }
        : { name_product:"", sku:"", price:0, image:"", id_brand:1, id_style:1, id_sex:1 },
      file: null, // เก็บไฟล์ที่เลือก
      brands: {1:"Nike",2:"Adidas",3:"Puma",4:"New Balance",5:"Converse",6:"Vans"},
      styles: {1:"lifestyle",2:"sport",3:"run"},
      sexs: {1:"women",2:"men",3:"unisex"}
    };
  },
  computed: {
    editing() {
      return !!this.product;
    }
  },
  watch: {
    product(n) {
      this.form = n
        ? { ...n }
        : {
            name_product: "",
            sku: "",
            price: 0,
            image: "",
            id_brand: 1,
            id_style: 1,
            id_sex: 1
          };
    }
  },
  methods: {
  onFileChange(e) {
    this.file = e.target.files[0];
    if (this.file) {
      this.form.imagePreview = URL.createObjectURL(this.file);
    }
  },
  async submit() {
    let payload = { ...this.form };

    // อัปโหลดไฟล์ก่อนบันทึก
    if (this.file) {
      const formData = new FormData();
      formData.append("file", this.file);
      const res = await axios.post("http://localhost:3002/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      payload.img = res.data.filename; // ใช้ชื่อไฟล์ที่ได้จาก server
    } else {
      payload.img = this.form.image; // ใช้ชื่อไฟล์เดิมถ้าไม่เปลี่ยน
    }

    this.$emit("save", payload);
  },
  close() { this.$emit("close"); }
}
};
</script>

<style scoped>
.modal {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  align-items: center;
  justify-content: center;
}
.modal.active { display: flex; }
.modal-content {
  background: white;
  padding: 20px;
  border-radius: 6px;
  width: 400px;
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
.form-label { display:block; margin-bottom: 4px; font-weight: 500; }
.d-flex { display: flex; }
.gap-2 { gap: 8px; }
.justify-content-end { justify-content: flex-end; }
</style>
