<script setup lang="ts">
import { formatPrice } from '../../lib/pricing'
import { ref, onMounted } from 'vue'
import axios from '../../api/axios'

type Order = {
  id: string
  total: number
  createdAt: string
  items: any[]
  status?: string
}

const orders = ref<Order[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await axios.get('/orders/my')
    orders.value = res.data
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})
</script>

<template>

  <div>

    <div class="mb-6">

      <h2 class="text-2xl font-bold">
        {{ $t('account.orders.title') }}
      </h2>

      <p class="text-gray-500 mt-1">
        {{ $t('account.orders.subtitle') }}
      </p>

    </div>

    <div
      v-if="loading"
      class="text-gray-400"
    >
      {{ $t('account.loading') }}
    </div>

    <div
      v-else-if="orders.length === 0"
      class="
        border
        rounded-2xl
        p-10
        text-center
      "
    >

      <div class="text-5xl mb-4">
        📦
      </div>

      <p class="text-gray-400">
        {{ $t('account.orders.empty') }}
      </p>

    </div>

    <div
      v-else
      class="space-y-4"
    >

      <div
        v-for="order in orders"
        :key="order.id"
        class="
          border
          rounded-2xl
          p-5
          transition
          hover:shadow-sm
        "
      >

        <div
          class="
            flex
            flex-col
            md:flex-row
            md:items-center
            md:justify-between
            gap-3
            mb-4
          "
        >

          <div>

            <p class="font-semibold text-lg">
              {{ $t('account.orders.order', { id: order.id.slice(0, 6) }) }}
            </p>

            <p class="text-gray-400 text-sm mt-1">
              {{ new Date(order.createdAt).toLocaleDateString() }}
            </p>

          </div>

          <div
            class="
              bg-green-100
              text-green-700
              text-sm
              px-3 py-1
              rounded-full
              w-fit
            "
          >
            {{ $t('orderStatus.' + (order.status || 'PAID')) }}
          </div>

        </div>

        <div
          class="
            flex
            items-center
            justify-between
            text-sm md:text-base
          "
        >

          <p class="text-gray-500">
            {{ $t('account.orders.items', { count: order.items.length }) }}
          </p>

          <p class="font-bold text-lg">
            {{ formatPrice(order.total) }}
          </p>

        </div>

      </div>

    </div>

  </div>

</template>