<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">สถิติและวิเคราะห์</h1>
      <p class="page-subtitle">ดูภาพรวมยอดขาย หมวดหมู่ และแนวโน้มเวลา</p>
    </div>

    <div class="grid-3">
      <Card>
        <template #title>ยอดขายรวม (เดือนนี้)</template>
        <template #body>
          <div class="large-number">฿125,430</div>
          <p class="muted">เปลี่ยนแปลง +12.5% จากเดือนก่อน</p>
        </template>
      </Card>

      <Card>
        <template #title>การสั่งซื้อ (7 วัน)</template>
        <template #body>
          <div class="large-number">1,284</div>
          <p class="muted">คำสั่งซื้อที่ยังไม่เสร็จ: 42</p>
        </template>
      </Card>

      <Card>
        <template #title>ลูกค้าใหม่ (เดือนนี้)</template>
        <template #body>
          <div class="large-number">324</div>
          <p class="muted">อัตราการกลับมาซื้อ: 28%</p>
        </template>
      </Card>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">ยอดขายตามหมวดหมู่</h3>
      </div>
      <div class="card-body chart-area">
        <CategoryChart />
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">แนวโน้มยอดขายตามเวลา</h3>
      </div>
      <div class="card-body chart-area">
        <TimeChart />
      </div>
    </div>
  </div>
</template>

<script>
import Card from '../components/Card.vue';
import CategoryChart from '../components/CategoryChart.vue';
import TimeChart from '../components/TimeChart.vue';

export default {
  components: { Card, CategoryChart, TimeChart }
};
</script>

<style scoped>
.grid-3 { display:flex; gap:16px; margin-bottom:16px; }
.chart-area { height: 360px; }
.large-number { font-size: 28px; font-weight:700; }
.muted { color:var(--text-muted, #6b7280); }
</style>
