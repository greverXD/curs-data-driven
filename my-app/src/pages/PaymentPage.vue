<script setup>
import Footer from '../widgets/Footer.vue'
import Header from '../widgets/Header.vue'
</script>

<template>

  <div class="min-h-screen flex flex-col">

    <Header />

    <main
      class="
        flex-1
        max-w-6xl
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
        {{ $t('payment.title') }}
      </h1>

      <div
        class="
          bg-black
          text-white
          rounded-2xl
          p-6
          md:p-8
          mb-10
          flex
          flex-col
          sm:flex-row
          sm:items-center
          gap-4
        "
      >

        <div class="text-4xl">
          🛡️
        </div>

        <div>

          <h2
            class="
              text-xl
              font-semibold
            "
          >
            {{ $t('payment.secureTitle') }}
          </h2>

          <p
            class="
              text-gray-400
              text-sm
              mt-1
            "
          >
            {{ $t('payment.secureText') }}
          </p>

        </div>

      </div>

      <div
        class="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-6
          mb-10
        "
      >

        <div
          class="
            border
            rounded-2xl
            p-6
            hover:shadow-md
            transition
          "
        >
          <div class="text-3xl mb-3">
            💳
          </div>

          <h3 class="text-xl font-semibold mb-2">
            {{ $t('payment.cardsTitle') }}
          </h3>

          <p class="text-gray-500 mb-4">
            {{ $t('payment.cardsBrands') }}
          </p>

          <ul
            class="
              text-gray-600
              text-sm
              space-y-2
            "
          >
            <li>{{ $t('payment.cardsInstant') }}</li>
            <li>{{ $t('payment.cards3ds') }}</li>
            <li>{{ $t('payment.cardsRefund') }}</li>
          </ul>
        </div>

        <div
          class="
            border
            rounded-2xl
            p-6
            hover:shadow-md
            transition
          "
        >
          <div class="text-3xl mb-3">
            📱
          </div>

          <h3 class="text-xl font-semibold mb-2">
            {{ $t('payment.walletsTitle') }}
          </h3>

          <p class="text-gray-500 mb-4">
            {{ $t('payment.walletsBrands') }}
          </p>

          <ul
            class="
              text-gray-600
              text-sm
              space-y-2
            "
          >
            <li>{{ $t('payment.walletsFast') }}</li>
            <li>{{ $t('payment.walletsNoFee') }}</li>
            <li>{{ $t('payment.walletsRefund') }}</li>
          </ul>
        </div>

      </div>

    </main>

    <Footer />

  </div>

</template>