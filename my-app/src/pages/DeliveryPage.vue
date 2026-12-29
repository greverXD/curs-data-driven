<script setup>
import { formatPrice, DELIVERY_PRICES } from '../lib/pricing'
import Footer from '../widgets/Footer.vue'
import Header from '../widgets/Header.vue'
</script>

<template>

  <div class="min-h-screen flex flex-col">

    <Header />

    <main
      class="
        flex-1
        max-w-5xl
        mx-auto
        w-full
        px-4
        md:px-6
        py-6
        md:py-10
      "
    >

      <h1
        class="
          text-3xl
          md:text-4xl
          font-bold
          mb-8
        "
      >
        {{ $t('delivery.title') }}
      </h1>

      <div
        class="
          grid
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          gap-4
          mb-10
        "
      >

        <div
          class="
            border
            rounded-2xl
            p-6
            text-center
            hover:shadow-md
            transition
          "
        >
          <div class="text-4xl mb-3">
            📦
          </div>

          <p class="font-semibold">
            {{ $t('delivery.packTitle') }}
          </p>

          <p class="text-sm text-gray-500 mt-2">
            {{ $t('delivery.packText') }}
          </p>
        </div>

        <div
          class="
            border
            rounded-2xl
            p-6
            text-center
            hover:shadow-md
            transition
          "
        >
          <div class="text-4xl mb-3">
            🚚
          </div>

          <p class="font-semibold">
            {{ $t('delivery.shipTitle') }}
          </p>

          <p class="text-sm text-gray-500 mt-2">
            {{ $t('delivery.shipText') }}
          </p>
        </div>

        <div
          class="
            border
            rounded-2xl
            p-6
            text-center
            hover:shadow-md
            transition
          "
        >
          <div class="text-4xl mb-3">
            ✔
          </div>

          <p class="font-semibold">
            {{ $t('delivery.receiveTitle') }}
          </p>

          <p class="text-sm text-gray-500 mt-2">
            {{ $t('delivery.receiveText') }}
          </p>
        </div>

      </div>

      <div
        class="
          border
          rounded-2xl
          p-5
          md:p-6
          mb-10
        "
      >

        <h2
          class="
            text-2xl
            font-semibold
            mb-6
          "
        >
          {{ $t('delivery.methodsTitle') }}
        </h2>

        <div class="space-y-6">

          <div>
            <p class="font-semibold">
              {{ $t('delivery.courier') }}
            </p>

            <p class="text-sm text-gray-500 mt-1">
              {{ $t('delivery.courierPrice', { price: formatPrice(DELIVERY_PRICES.courier) }) }}
            </p>

            <p class="text-sm text-gray-500">
              {{ $t('delivery.freeFrom', { price: formatPrice(DELIVERY_PRICES.freeFrom) }) }}
            </p>

            <p class="text-sm text-gray-500">
              {{ $t('delivery.courierTime') }}
            </p>
          </div>

          <div>
            <p class="font-semibold">
              {{ $t('delivery.post') }}
            </p>

            <p class="text-sm text-gray-500 mt-1">
              {{ $t('delivery.postPrice', { price: formatPrice(DELIVERY_PRICES.post) }) }}
            </p>

            <p class="text-sm text-gray-500">
              {{ $t('delivery.postTime') }}
            </p>
          </div>

          <div>
            <p class="font-semibold">
              {{ $t('delivery.pickup') }}
            </p>

            <p class="text-sm text-gray-500 mt-1">
              {{ $t('delivery.pickupPrice', { price: formatPrice(DELIVERY_PRICES.pickup) }) }}
            </p>

            <p class="text-sm text-gray-500">
              {{ $t('delivery.freeFrom', { price: formatPrice(DELIVERY_PRICES.freeFrom) }) }}
            </p>

            <p class="text-sm text-gray-500">
              {{ $t('delivery.pickupTime') }}
            </p>
          </div>

        </div>

      </div>

      <div class="mb-10">

        <h2
          class="
            text-2xl
            font-semibold
            mb-5
          "
        >
          {{ $t('delivery.termsTitle') }}
        </h2>

        <ul
          class="
            text-gray-600
            space-y-3
            text-sm
          "
        >
          <li>{{ $t('delivery.termFree', { price: formatPrice(DELIVERY_PRICES.freeFrom) }) }}</li>
          <li>{{ $t('delivery.termCod') }}</li>
          <li>{{ $t('delivery.termFitting') }}</li>
          <li>{{ $t('delivery.termSms') }}</li>
          <li>{{ $t('delivery.termSameDay') }}</li>
        </ul>

      </div>

      <div
        class="
          border
          rounded-2xl
          p-5
          md:p-6
          bg-gray-50
        "
      >

        <h2
          class="
            text-2xl
            font-semibold
            mb-4
          "
        >
          {{ $t('delivery.internationalTitle') }}
        </h2>

        <p class="text-gray-600 leading-7">
          {{ $t('delivery.internationalText') }}
        </p>

      </div>

    </main>

    <Footer />

  </div>

</template>