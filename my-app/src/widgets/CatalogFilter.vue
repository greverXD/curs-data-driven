<script setup lang="ts">
import { ALL_CATEGORIES, CATEGORIES, categoryLabel } from '../lib/categories'

const props = defineProps<{
  category: string
  sort: 'asc' | 'desc' | null
}>()

const emit = defineEmits(['update:category', 'update:sort'])

const onSortChange = (e: Event) => {
  const target = e.target as HTMLSelectElement
  emit('update:sort', target.value)
}

const categories = [
  ALL_CATEGORIES,
  ...CATEGORIES.map((category) => category.value)
]
</script>

<template>
  <aside
    class="
      lg:sticky
      lg:top-10
      h-fit
      border
      p-4
      rounded
      shadow-sm
      bg-white
    "
  >

    <h2 class="font-bold text-xl mb-4">
      {{ $t('catalog.filter') }}
    </h2>

    <div class="flex flex-wrap lg:flex-col gap-2 mb-6">

      <button
        v-for="cat in categories"
        :key="cat"
        @click="emit('update:category', cat)"
        class="
          text-sm md:text-base
          px-3 py-2
          rounded
          transition
          border
        "
        :class="
          category === cat
            ? 'bg-black text-white border-black'
            : 'hover:bg-gray-100 border-gray-200'
        "
      >
        {{ categoryLabel(cat, $t) }}
      </button>

    </div>

    <div>

      <h3 class="mb-2 font-medium">
        {{ $t('catalog.price') }}
      </h3>

      <select
        class="w-full border px-3 py-2 rounded"
        @change="onSortChange"
        :value="sort || ''"
      >
        <option value="">
          {{ $t('catalog.noSort') }}
        </option>

        <option value="asc">
          {{ $t('catalog.priceAsc') }}
        </option>

        <option value="desc">
          {{ $t('catalog.priceDesc') }}
        </option>
      </select>

    </div>

  </aside>
</template>