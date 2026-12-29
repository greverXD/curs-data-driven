<script setup lang="ts">
import { formatPrice, getDiscountPrice } from '../../lib/pricing'

const props = defineProps<{
  product: any
  selectedVariant: any
  selectedSize: string | null
}>()

defineEmits(['selectSize'])
</script>

<template>

  <div class="w-full min-w-0 max-w-full">

    <h1 class="text-3xl md:text-4xl font-bold">
      {{ product.title }}
    </h1>

    <div
  class="
    flex
    items-center
    gap-3
    mt-3
    flex-wrap
  "
>

  <p class="text-3xl font-bold">
    {{
      formatPrice(
        getDiscountPrice(
          selectedVariant?.price,
          product.discountPercent || 0
        )
      )
    }}
  </p>

  <p
    v-if="product.discountPercent"
    class="
      text-xl
      text-gray-400
      line-through
    "
  >
    {{ formatPrice(selectedVariant?.price) }}
  </p>

  <div
    v-if="product.discountPercent"
    class="
      bg-red-500
      text-white
      text-sm
      px-3 py-1
      rounded-full
      font-semibold
    "
  >
    -{{ product.discountPercent }}%
  </div>

</div>

    <p class="mt-6 text-gray-600 leading-7">
      {{ product.description }}
    </p>

    <div class="mt-8">

      <p class="mb-3 font-medium">
        {{ $t('product.size') }}
      </p>

      <div class="flex gap-3 flex-wrap">

        <button
          v-for="v in product.variants"
          :key="v.id"
          @click="$emit('selectSize', v.size)"
          class="
            border
            px-4 py-2
            rounded
            transition-all
            duration-200
          "
          :class="
            selectedSize === v.size
              ? 'bg-black text-white border-black'
              : 'bg-white text-black border-gray-300 hover:border-black'
          "
        >
          {{ v.size }}
        </button>

      </div>

    </div>

 <div class="mt-6 text-sm text-gray-500">

      <span v-if="selectedVariant?.stock > 0">
        {{ $t('product.inStock', { count: selectedVariant.stock }) }}
      </span>

      <span v-else class="text-red-500">
        {{ $t('product.outOfStock') }}
      </span>

    </div>

  </div>

</template>