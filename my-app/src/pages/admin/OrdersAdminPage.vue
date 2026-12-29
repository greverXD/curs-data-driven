<script setup lang="ts">
import { formatPrice } from '../../lib/pricing'
import { onMounted, ref } from 'vue'
import api from "../../api/axios"

const orders = ref<any[]>([])

const currentPage = ref(1)

const totalPages = ref(1)

const status = ref('')

const loadOrders = async () => {
  const query =
    `?page=${currentPage.value}&limit=5` +
    (status.value
      ? `&status=${status.value}`
      : '')

  const res = await api.get(
    `/orders/admin/all${query}`
  )

  orders.value = res.data.orders

  totalPages.value = res.data.totalPages
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++

    loadOrders()
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--

    loadOrders()
  }
}

onMounted(loadOrders)
</script>

<template>

  <div>

    <div
      class="
        flex
        flex-col
        md:flex-row
        md:items-center
        md:justify-between
        gap-4
        mb-6
      "
    >

      <h1 class="text-3xl font-bold">
        {{ $t('admin.orders.title') }}
      </h1>

      <select
        v-model="status"
        @change="loadOrders"
        class="
          border
          rounded-xl
          px-4 py-2
          w-full md:w-[220px]
        "
      >

        <option value="">
          {{ $t('admin.orders.all') }}
        </option>

        <option value="PENDING">
          {{ $t('orderStatus.PENDING') }}
        </option>

        <option value="PAID">
          {{ $t('orderStatus.PAID') }}
        </option>

        <option value="DELIVERED">
          {{ $t('orderStatus.DELIVERED') }}
        </option>

      </select>

    </div>

    <div class="space-y-4 md:hidden">

      <div
        v-for="order in orders"
        :key="order.id"
        class="
          bg-white
          rounded-2xl
          border
          p-4
        "
      >

        <div class="space-y-2">

          <p class="font-bold break-all">
            {{ order.user?.email }}
          </p>

          <p>
            {{ $t('admin.orders.id', { id: order.id.slice(0, 8) }) }}
          </p>

          <p>
            {{ formatPrice(order.total) }}
          </p>

          <p>
            {{ $t('orderStatus.' + order.status) }}
          </p>

          <p class="text-gray-500 text-sm">
            {{
              new Date(order.createdAt)
                .toLocaleDateString()
            }}
          </p>

        </div>

      </div>

    </div>

    <div
      class="
        hidden
        md:block
        bg-white
        rounded-2xl
        border
        overflow-x-auto
      "
    >

      <table class="w-full min-w-[700px]">

        <thead class="bg-gray-50 border-b">

          <tr>

            <th class="text-left p-4">
              {{ $t('admin.orders.table.id') }}
            </th>

            <th class="text-left p-4">
              {{ $t('admin.orders.table.user') }}
            </th>

            <th class="text-left p-4">
              {{ $t('admin.orders.table.total') }}
            </th>

            <th class="text-left p-4">
              {{ $t('admin.orders.table.status') }}
            </th>

            <th class="text-left p-4">
              {{ $t('admin.orders.table.date') }}
            </th>

          </tr>

        </thead>

        <tbody>

          <tr
            v-for="order in orders"
            :key="order.id"
            class="border-b"
          >

            <td class="p-4">
              {{ order.id.slice(0, 8) }}
            </td>

            <td class="p-4 break-all">
              {{ order.user?.email }}
            </td>

            <td class="p-4">
              {{ formatPrice(order.total) }}
            </td>

            <td class="p-4">
              {{ $t('orderStatus.' + order.status) }}
            </td>

            <td class="p-4">
              {{
                new Date(order.createdAt)
                  .toLocaleDateString()
              }}
            </td>

          </tr>

        </tbody>

      </table>

    </div>

    <div
      v-for="order in orders"
      :key="order.id + '-details'"
      class="
        bg-white
        mt-6
        rounded-2xl
        p-4 md:p-6
        border
      "
    >

      <h2 class="text-2xl font-bold mb-4">
        {{ $t('admin.orders.details') }}
      </h2>

      <div class="space-y-2 break-all">

        <p>
          <b>{{ $t('admin.orders.name') }}</b>
          {{ order.customerName }}
        </p>

        <p>
          <b>{{ $t('admin.orders.phone') }}</b>
          {{ order.phone }}
        </p>

        <p>
          <b>{{ $t('admin.orders.address') }}</b>
          {{ order.address }}
        </p>

        <p>
          <b>{{ $t('admin.orders.payment') }}</b>
          {{ $t('paymentMethod.' + order.paymentMethod) }}
        </p>

        <p>
          <b>{{ $t('admin.orders.comment') }}</b>
          {{ order.comment || '—' }}
        </p>

      </div>

      <div class="mt-6">

        <h3 class="font-bold mb-3">
          {{ $t('admin.orders.items') }}
        </h3>

        <div class="space-y-3">

          <div
            v-for="item in order.items"
            :key="item.id"
            class="
              border
              rounded-xl
              p-3
            "
          >

            <p class="font-semibold">
              {{ item.product.title }}
            </p>

            <p class="text-sm text-gray-500">
              {{ $t('admin.orders.size', { size: item.variant?.size }) }}
            </p>

            <p class="text-sm text-gray-500">
              {{ $t('admin.orders.quantity', { count: item.quantity }) }}
            </p>

          </div>

        </div>

      </div>

    </div>

    <div
      class="
        flex
        justify-center
        items-center
        gap-4
        mt-8
        flex-wrap
      "
    >

      <button
        @click="prevPage"
        class="
          px-4 py-2
          border
          rounded-xl
        "
      >
        {{ $t('admin.orders.prev') }}
      </button>

      <span class="font-semibold">
        {{ currentPage }} / {{ totalPages }}
      </span>

      <button
        @click="nextPage"
        class="
          px-4 py-2
          border
          rounded-xl
        "
      >
        {{ $t('admin.orders.next') }}
      </button>

    </div>

  </div>

</template>