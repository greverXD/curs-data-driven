<script setup lang="ts">
import { ref } from 'vue'
import LocaleSwitcher from '../../features/locale/LocaleSwitcher.vue'

defineEmits(['openSidebar'])

const period = ref('7d')
const region = ref('all')

const resetFilters = () => {
  period.value = '7d'
  region.value = 'all'
}
</script>

<template>

  <header
    class="
      min-h-[72px]
      bg-white
      border-b
      border-gray-200
      px-4 md:px-6
      py-4
      flex
      flex-col
      md:flex-row
      md:items-center
      md:justify-between
      gap-4
    "
  >

    <div class="flex items-center gap-4">

      <button
        class="lg:hidden text-3xl"
        @click="$emit('openSidebar')"
      >
        ☰
      </button>

      <h2 class="text-2xl font-bold">
        {{ $t('admin.title') }}
      </h2>

    </div>

    <div
      class="
        flex
        flex-wrap
        items-center
        gap-3
      "
    >

      <select
        v-model="period"
        class="
          border
          rounded-xl
          px-4 py-2
          bg-white
        "
      >
        <option value="7d">{{ $t('admin.period.7d') }}</option>
        <option value="30d">{{ $t('admin.period.30d') }}</option>
        <option value="90d">{{ $t('admin.period.90d') }}</option>
      </select>

      <select
        v-model="region"
        class="
          border
          rounded-xl
          px-4 py-2
          bg-white
        "
      >
        <option value="all">{{ $t('admin.region.all') }}</option>
        <option value="minsk">{{ $t('admin.region.minsk') }}</option>
        <option value="brest">{{ $t('admin.region.brest') }}</option>
        <option value="vitebsk">{{ $t('admin.region.vitebsk') }}</option>
        <option value="gomel">{{ $t('admin.region.gomel') }}</option>
        <option value="grodno">{{ $t('admin.region.grodno') }}</option>
        <option value="mogilev">{{ $t('admin.region.mogilev') }}</option>
      </select>

      <LocaleSwitcher />

      <button
        @click="resetFilters"
        class="
          bg-black
          text-white
          px-4 py-2
          rounded-xl
          transition
          hover:bg-gray-800
        "
      >
        {{ $t('admin.reset') }}
      </button>

    </div>

  </header>

</template>