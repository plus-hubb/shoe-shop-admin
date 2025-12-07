<template>
  <canvas ref="canvas"></canvas>
</template>

<script>
import { onMounted, ref } from 'vue';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

export default {
  name: 'CategoryChart',
  setup() {
    const canvas = ref(null);
    onMounted(() => {
      if (!canvas.value) return;
      new Chart(canvas.value, {
        type: 'doughnut',
        data: {
          labels: ['อิเล็กทรอนิกส์', 'แฟชั่น', 'บ้าน', 'กีฬา', 'หนังสือ'],
          datasets: [{
            data: [45, 20, 15, 12, 8],
            backgroundColor: ['rgba(99,102,241,0.9)','rgba(16,185,129,0.9)','rgba(59,130,246,0.9)','rgba(249,115,22,0.9)','rgba(234,88,12,0.9)']
          }]
        },
        options: { responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'right' } } }
      });
    });
    return { canvas };
  }
};
</script>

<style scoped>
canvas { width:100%; height:320px; display:block; }
</style>
