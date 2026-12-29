<script setup lang="ts">
import { Line } from 'vue-chartjs'
import { computed } from "vue"
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from 'chart.js'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement)

const props = defineProps<{
  data: { date: string; count: number }[]
}>()

const chartData = computed(() => ({
  labels: props.data.map(i => i.date),
  datasets: [
    {
      label: t('charts.visits'),
      data: props.data.map(i => i.count)
    }
  ]
}))
</script>

<template>
  <Line :data="chartData" />
</template>