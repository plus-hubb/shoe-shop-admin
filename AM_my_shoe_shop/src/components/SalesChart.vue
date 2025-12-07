<template>
  <canvas ref="canvas"></canvas>
</template>

<script>
import { onMounted, ref } from 'vue';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

export default {
  setup(){
    const canvas = ref(null);
    onMounted(()=>{
      if(!canvas.value) return;
      new Chart(canvas.value, {
        type: 'line',
        data: {
          labels: ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.'],
          datasets: [{
            label: 'ยอดขาย (บาท)',
            data: [85000,92000,78000,105000,118000,125000,108000,135000,125430],
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99,102,241,0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4
          }]
        },
        options: { responsive:true, maintainAspectRatio:false }
      });
    });
    return { canvas };
  }
};
</script>

<style scoped>
canvas { width:100%; height:300px; display:block; }
</style>
