<script setup lang="ts">
import { onMounted, ref } from 'vue'
import api from '../../api/axios'

const data = ref<any>(null)

onMounted(async () => {
  const res = await api.get(
    '/analytics/dashboard'
  )

  data.value = res.data
})
</script>

<template>

  <div v-if="data">

    <div
      class="
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-3
        gap-6
      "
    >
      <div
        class="
          bg-white
          p-4 md:p-6
          rounded-2xl
          border
          overflow-hidden
        "
      >

        <h2 class="text-2xl font-bold mb-4">
          {{ $t('admin.geo.browsers') }}
        </h2>

        <div
          v-for="(value, key) in data.geography.browsers"
          :key="key"
          class="
            flex
            justify-between
            gap-4
            mb-3
            break-all
          "
        >

          <span>{{ key }}</span>

          <span class="font-semibold">
            {{ value }}
          </span>

        </div>

      </div>

      <div
        class="
          bg-white
          p-4 md:p-6
          rounded-2xl
          border
          overflow-hidden
        "
      >

        <h2 class="text-2xl font-bold mb-4">
          {{ $t('admin.geo.devices') }}
        </h2>

        <div
          v-for="(value, key) in data.geography.devices"
          :key="key"
          class="
            flex
            justify-between
            gap-4
            mb-3
          "
        >

          <span>{{ key }}</span>

          <span class="font-semibold">
            {{ value }}
          </span>

        </div>

      </div>

      <div
        class="
          bg-white
          p-4 md:p-6
          rounded-2xl
          border
          overflow-hidden
        "
      >

        <h2 class="text-2xl font-bold mb-4">
          {{ $t('admin.geo.os') }}
        </h2>

        <div
          v-for="(value, key) in data.geography.os"
          :key="key"
          class="
            flex
            justify-between
            gap-4
            mb-3
            break-all
          "
        >

          <span>{{ key }}</span>

          <span class="font-semibold">
            {{ value }}
          </span>

        </div>

      </div>

    </div>

  </div>

</template>