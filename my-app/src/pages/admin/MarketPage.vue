<script setup lang="ts">
import { formatPrice } from '../../lib/pricing'
import { categoryLabel } from '../../lib/categories'
import { onMounted, ref } from 'vue'
import api from '../../api/axios'

const data = ref<any>(null)

onMounted(async () => {
  const res = await api.get('/analytics/dashboard')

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
          {{ $t('admin.market.topCategories') }}
        </h2>

        <div
          v-for="item in data.market.topCategories"
          :key="item.category"
          class="
            flex
            justify-between
            gap-4
            mb-3
          "
        >

          <span>{{ categoryLabel(item.category, $t) }}</span>

          <span class="font-semibold">
            {{ item.sold }}
          </span>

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
          {{ $t('admin.market.conversion') }}
        </h2>

        <div class="space-y-4">

          <div
            class="
              flex
              justify-between
              border-b
              pb-3
            "
          >

            <span>{{ $t('admin.market.productToCart') }}</span>

            <span class="font-bold">
              {{ data.market.conversion.viewsToCart }}%
            </span>

          </div>

          <div
            class="
              flex
              justify-between
            "
          >

            <span>{{ $t('admin.market.cartToOrder') }}</span>

            <span class="font-bold">
              {{ data.market.conversion.cartToOrder }}%
            </span>

          </div>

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
          {{ $t('admin.market.aov') }}
        </h2>

        <p
          class="
            text-3xl
            md:text-4xl
            font-bold
            break-words
          "
        >
          {{ formatPrice(Math.round(data.market.averageOrderValue)) }}
        </p>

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
          {{ $t('admin.market.topSizes') }}
        </h2>

        <div
          v-for="item in data.market.topSizes"
          :key="item.size"
          class="
            flex
            justify-between
            gap-4
            mb-3
          "
        >

          <span>{{ item.size }}</span>

          <span class="font-semibold">
            {{ item.sold }}
          </span>

        </div>

      </div>

    </div>

  </div>

</template>