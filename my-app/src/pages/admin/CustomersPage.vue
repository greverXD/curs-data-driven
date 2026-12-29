<script setup lang="ts">
import { formatPrice } from '../../lib/pricing'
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
        xl:grid-cols-2
        gap-6
      "
    >

      <div
        class="
          bg-white
          rounded-2xl
          p-4 md:p-6
          border
        "
      >

        <h2 class="text-2xl font-bold mb-4">
          {{ $t('admin.customers.recent') }}
        </h2>

        <div
          v-for="user in data.customers.latestUsers"
          :key="user.id"
          class="
            border-b
            py-3
            break-all
          "
        >

          <p class="font-semibold">
            {{ user.email }}
          </p>

          <p class="text-sm text-gray-500">
            {{ $t('admin.customers.ip', { ip: user.ipAddress }) }}
          </p>

          <p class="text-sm text-gray-500">
            {{
              new Date(user.createdAt)
                .toLocaleDateString()
            }}
          </p>

        </div>

      </div>

      <div
        class="
          bg-white
          rounded-2xl
          p-4 md:p-6
          border
        "
      >

        <h2 class="text-2xl font-bold mb-4">
          {{ $t('admin.customers.mostActive') }}
        </h2>

        <div
          v-for="user in data.customers.activeUsers"
          :key="user.email"
          class="
            border-b
            py-3
            break-all
          "
        >

          <p class="font-semibold">
            {{ user.email }}
          </p>

          <p>
            {{ $t('admin.customers.activity', { count: user.activity }) }}
          </p>

          <p>
            {{ $t('admin.customers.orders', { count: user.orders }) }}
          </p>

          <p>
            {{ $t('admin.customers.totalSpent', { sum: formatPrice(user.totalSpent) }) }}
          </p>

        </div>

      </div>

      <div
        class="
          bg-white
          rounded-2xl
          p-4 md:p-6
          border
        "
      >

        <h2 class="text-2xl font-bold mb-4">
          {{ $t('admin.customers.browsers') }}
        </h2>

        <p class="mb-2">
          {{ $t('admin.customers.chrome', { count: data.customers.analytics.chromeUsers }) }}
        </p>

        <p>
          {{ $t('admin.customers.mobile', { count: data.customers.analytics.mobileUsers }) }}
        </p>

      </div>

    </div>

  </div>

</template>