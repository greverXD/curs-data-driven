<script setup lang="ts">
import { formatPrice } from '../../lib/pricing'
import { onMounted, ref } from 'vue'
import api from '../../api/axios'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const data = ref<any>(null)

const loading = ref(true)

onMounted(async () => {
  try {
    const res = await api.get(
      '/analytics/dashboard'
    )

    data.value = res.data
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})

const KNOWN_ACTIONS = ['PAGE_VIEW', 'PRODUCT_VIEW', 'ADD_TO_CART', 'ORDER_CREATED']

const getActionText = (type: string) =>
  KNOWN_ACTIONS.includes(type)
    ? t(`admin.analytics.action.${type}`)
    : type
</script>

<template>

  <div
    v-if="loading"
    class="text-center py-20 text-gray-500"
  >
    {{ $t('admin.analytics.loading') }}
  </div>


  <div
    v-else-if="data"
    class="space-y-6"
  >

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
          overflow-hidden
        "
      >

        <h2 class="text-2xl font-bold mb-6">
          {{ $t('admin.analytics.funnel') }}
        </h2>

        <div class="space-y-4">

          <div
            class="
              flex
              justify-between
              gap-4
              text-sm md:text-base
            "
          >
            <span>{{ $t('admin.events.pageView') }}</span>
            <span>{{ data.funnel.pageViews }}</span>
          </div>

          <div
            class="
              flex
              justify-between
              gap-4
              text-sm md:text-base
            "
          >
            <span>{{ $t('admin.events.productView') }}</span>
            <span>{{ data.funnel.productViews }}</span>
          </div>

          <div
            class="
              flex
              justify-between
              gap-4
              text-sm md:text-base
            "
          >
            <span>{{ $t('admin.events.addToCart') }}</span>
            <span>{{ data.funnel.addToCart }}</span>
          </div>

          <div
            class="
              flex
              justify-between
              gap-4
              text-sm md:text-base
            "
          >
            <span>{{ $t('admin.events.orders') }}</span>
            <span>{{ data.funnel.orders }}</span>
          </div>

        </div>

      </div>

      <div
        class="
          bg-white
          rounded-2xl
          p-4 md:p-6
          border
          overflow-hidden
        "
      >

        <h2 class="text-2xl font-bold mb-6">
          {{ $t('admin.analytics.visitsByHour') }}
        </h2>

        <div
          v-for="item in data.visitsByHour"
          :key="item.hour"
          class="
            flex
            justify-between
            mb-2
            text-sm md:text-base
          "
        >
          <span>{{ item.hour }}:00</span>

          <span>{{ item.visits }}</span>
        </div>

      </div>
      <div
        class="
          bg-white
          rounded-2xl
          p-4 md:p-6
          border
          overflow-hidden
        "
      >

        <h2 class="text-2xl font-bold mb-6">
          {{ $t('admin.analytics.revenue') }}
        </h2>

        <div
          v-for="item in data.orders"
          :key="item.date"
          class="
            flex
            justify-between
            gap-4
            mb-2
            text-sm md:text-base
          "
        >
          <span>{{ item.date }}</span>

          <span>{{ formatPrice(item.revenue) }}</span>
        </div>

      </div>

      <div
        class="
          bg-white
          rounded-2xl
          p-4 md:p-6
          border
          overflow-hidden
        "
      >

        <h2 class="text-2xl font-bold mb-6">
          {{ $t('admin.analytics.timeline') }}
        </h2>

        <div
          v-for="event in data.activity"
          :key="event.id"
          class="
            border-b
            py-3
            break-words
          "
        >

          <p class="font-semibold">
            {{
              new Date(event.createdAt)
                .toLocaleTimeString()
            }}
          </p>

          <p>
            {{
              event.user?.email || $t('admin.analytics.guest')
            }}

            {{ getActionText(event.type) }}
          </p>

          <p class="text-sm text-gray-500 break-all">
            {{ event.page || '—' }}
          </p>

        </div>

      </div>

    </div>

    <div
      class="
        bg-white
        rounded-2xl
        p-4 md:p-6
        border
        overflow-hidden
      "
    >

      <h2 class="text-2xl font-bold mb-6">
        {{ $t('admin.analytics.heatmap') }}
      </h2>

      <div
        v-for="item in data.heatmap.topPages"
        :key="item.page"
        class="
          flex
          items-start
          justify-between
          gap-4
          mb-2
          break-all
        "
      >
        <span>{{ item.page }}</span>

        <span>{{ item.visits }}</span>
      </div>

    </div>

  </div>

</template>