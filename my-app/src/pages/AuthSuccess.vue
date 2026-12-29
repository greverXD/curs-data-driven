<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { onMounted, ref } from 'vue'
import { useAuthStore } from '../store/auth'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const loading = ref(true)
const error = ref('')

onMounted(() => {
  const token = route.query.token as string
  const role = route.query.role as string
  const email = route.query.email as string
  const id = route.query.id as string

  if (!token) {
    error.value = t('authSuccess.error')
    loading.value = false
    return
  }

  auth.setAuth(
    {
      id,
      email,
      role
    },
    token
  )

  setTimeout(() => {
    router.push('/')
  }, 1200)
})
</script>

<template>

  <div
    class="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gradient-to-br
      from-zinc-900
      to-black
      text-white
      px-4
    "
  >

    <div
      class="
        w-full
        max-w-[340px]
        bg-zinc-800/80
        backdrop-blur-xl
        p-8
        rounded-2xl
        shadow-2xl
        border
        border-zinc-700
      "
    >

      <div
        v-if="loading && !error"
        class="flex flex-col items-center gap-4"
      >

        <div
          class="
            w-10 h-10
            border-4
            border-zinc-600
            border-t-white
            rounded-full
            animate-spin
          "
        ></div>

        <h2 class="text-lg font-semibold">
          {{ $t('authSuccess.title') }}
        </h2>

        <p class="text-sm text-zinc-400 text-center">
          {{ $t('authSuccess.wait') }}
        </p>

      </div>

      <div
        v-else
        class="
          flex
          flex-col
          items-center
          gap-4
          text-center
        "
      >

        <h2 class="text-lg font-semibold text-red-400">
          {{ $t('authSuccess.errorTitle') }}
        </h2>

        <p class="text-sm text-zinc-400">
          {{ error }}
        </p>

        <button
          @click="$router.push('/auth')"
          class="
            mt-2
            px-4 py-2
            bg-white
            text-black
            rounded-lg
            hover:bg-zinc-200
            transition
          "
        >
          {{ $t('authSuccess.back') }}
        </button>

      </div>

    </div>

  </div>

</template>