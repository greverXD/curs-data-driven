<template>
  <section class="px-4 md:px-8 py-10 bg-gray-100 text-center">

    <h2 class="text-2xl md:text-4xl font-bold mb-2">
      {{ $t('home.subscribeTitle') }}
    </h2>

    <p class="text-gray-500 text-sm md:text-base">
      {{ $t('home.subscribeText') }}
    </p>

    <div class="flex justify-center gap-4 md:gap-6 mt-6 text-2xl md:text-3xl">

      <a class="hover:scale-125 transition cursor-pointer">
        📸
      </a>

      <a class="hover:scale-125 transition cursor-pointer">
        💬
      </a>

      <a class="hover:scale-125 transition cursor-pointer">
        ▶️
      </a>

      <a class="hover:scale-125 transition cursor-pointer">
        🎵
      </a>

    </div>

  </section>
</template>