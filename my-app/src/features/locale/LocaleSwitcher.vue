<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { LOCALES, saveLocale, type Locale } from '../../i18n/locale'

const { locale } = useI18n()

const changeLocale = (value: Locale) => {
  locale.value = value
  saveLocale(value)
}
</script>

<template>

  <div class="flex items-center rounded-lg border text-sm overflow-hidden">

    <button
      v-for="item in LOCALES"
      :key="item"
      type="button"
      @click="changeLocale(item)"
      :class="[
        'px-2.5 py-1 uppercase transition',
        locale === item
          ? 'bg-black text-white'
          : 'text-gray-600 hover:bg-gray-100'
      ]"
    >
      {{ item }}
    </button>

  </div>

</template>
