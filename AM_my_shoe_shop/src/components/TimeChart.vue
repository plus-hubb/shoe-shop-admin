<template>
  <canvas ref="canvas"></canvas>
</template>

<script>
import { onMounted, ref } from 'vue';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

export default {
  name: 'TimeChart',
  setup() {
    const canvas = ref(null);
    onMounted(() => {
      if (!canvas.value) return;
      new Chart(canvas.value, {
        type: 'bar',
        data: {
          labels: ['01','02','03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24'],
          datasets: [
            { label: 'ยอดขาย (ชั่วโมง)', data: Array.from({length:24}, ()=>Math.floor(Math.random()*20000)+2000), backgroundColor: 'rgba(99,102,241,0.7)' }
          ]
        },
        options: { responsive:true, maintainAspectRatio:false, scales:{ y:{ beginAtZero:true } } }
      });
    });
    return { canvas };
  }
};
</script>

<style scoped>
canvas { width:100%; height:320px; display:block; }
</style>
