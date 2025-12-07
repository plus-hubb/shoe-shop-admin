<template>
  <div class="modal" :class="{ active: open }" @click.self="close">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title">{{ editing ? 'แก้ไขลูกค้า' : 'เพิ่มลูกค้า' }}</h3>
        <button class="modal-close" @click="close">&times;</button>
      </div>
      <form @submit.prevent="submit">
        <div class="form-group">
          <label class="form-label">ชื่อ-นามสกุล</label>
          <input type="text" class="form-control" v-model="form.name" required />
        </div>
        <div class="form-group">
          <label class="form-label">อีเมล</label>
          <input type="email" class="form-control" v-model="form.email" />
        </div>
        <div class="form-group">
          <label class="form-label">เบอร์โทร</label>
          <input type="text" class="form-control" v-model="form.phone" />
        </div>
        <div class="form-group">
          <label class="form-label">สถานะ</label>
          <select class="form-control" v-model="form.status">
            <option value="active">ใช้งาน</option>
            <option value="inactive">ไม่ใช้งาน</option>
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
export default {
  props: {
    open: { type: Boolean, default: false },
    customer: { type: Object, default: null }
  },
  data() {
    return {
      form: this.customer ? { ...this.customer } : { name: '', email: '', phone: '', status: 'active' }
    };
  },
  computed: { editing() { return !!this.customer; } },
  watch: {
    customer(n) { this.form = n ? { ...n } : { name: '', email: '', phone: '', status: 'active' }; }
  },
  methods: {
    close() { this.$emit('close'); },
    submit() { this.$emit('save', { ...this.form }); }
  }
};
</script>

<style scoped>
.modal { position:fixed; inset:0; display:none; align-items:center; justify-content:center; background:rgba(0,0,0,0.4); z-index:1000; }
.modal.active { display:flex; }
.modal-content { width:640px; max-width:96%; background:white; border-radius:12px; padding:16px; }
.modal-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; }
.form-group { margin-bottom:10px; }
</style>
