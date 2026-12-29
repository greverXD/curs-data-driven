<template>

  <div>

    <div class="mb-6">

      <h2 class="text-2xl font-bold">
        {{ $t('account.payment.title') }}
      </h2>

      <p class="text-gray-500 mt-1">
        {{ $t('account.payment.subtitle') }}
      </p>

    </div>

    <div
      class="
        border
        rounded-2xl
        p-10
        text-center
      "
    >

      <div class="text-5xl mb-4">
        💳
      </div>

      <h3 class="text-xl font-semibold mb-3">
        {{ $t('account.payment.empty') }}
      </h3>

      <p class="text-gray-400 mb-6">
        {{ $t('account.payment.emptyText') }}
      </p>

      <button
        class="
          bg-black
          text-white
          px-6 py-3
          rounded-xl
          transition-all
          duration-300
          hover:bg-gray-800
          hover:scale-105
          active:scale-95
        "
      >
        {{ $t('account.payment.add') }}
      </button>

    </div>

  </div>

</template>