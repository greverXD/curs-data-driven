<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../../store/auth'

const auth = useAuthStore()

const email = ref(auth.user?.email || '')
</script>

<template>

  <div>

    <div class="mb-6">

      <h2 class="text-2xl font-bold">
        {{ $t('account.profile.title') }}
      </h2>

      <p class="text-gray-500 mt-1">
        {{ $t('account.profile.subtitle') }}
      </p>

    </div>

    <div class="space-y-5 max-w-xl">

      <div>

        <label class="block mb-2 text-sm text-gray-500">
          {{ $t('account.profile.email') }}
        </label>

        <input
          v-model="email"
          class="
            w-full
            border
            rounded-xl
            px-4 py-3
            outline-none
            focus:border-black
            transition
          "
        />

      </div>

      <button
        class="
          w-full sm:w-auto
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
        {{ $t('account.profile.save') }}
      </button>

    </div>

  </div>

</template>