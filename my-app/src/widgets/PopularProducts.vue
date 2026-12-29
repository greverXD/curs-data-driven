<script setup lang="ts">
import { onMounted, ref } from 'vue'

import ProductCard from '../entities/product/ProductCard.vue'

const products = ref<any[]>([])

onMounted(async () => {
  const res = await fetch(
    import.meta.env.VITE_API_URL + '/api/products/popular'
  )

  products.value = await res.json()
})
</script>

<template>
  <section class="px-4 md:px-8 py-10">

    <h2 class="text-2xl md:text-3xl font-bold mb-6">
      {{ $t('home.popular') }}
    </h2>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">

      <ProductCard
  v-for="product in products"
  :key="product.id"
  :id="product.id"
  :title="product.title"
  :image="product.variants?.[0]?.image"
  :price="product.variants?.[0]?.price || 0"
  :discountPercent="product.discountPercent"
/>

    </div>

  </section>
</template>