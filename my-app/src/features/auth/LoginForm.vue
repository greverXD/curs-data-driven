<script setup lang="ts">
import { ref } from 'vue'
import { login } from './api'
import { useAuthStore } from '../../store/auth'
import { useRouter } from 'vue-router'
import { translateServerError } from './errors'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const store = useAuthStore()
const router = useRouter()

const error = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)

const DEMO_EMAIL = 'demo@example.com'
const DEMO_ADMIN_EMAIL = 'admin-demo@example.com'
const DEMO_PASSWORD = 'demo1234'

const handleLogin = async (redirectTo = '/') => {
  if (loading.value) return

  try {
    loading.value = true

    const res = await login({
      email: email.value,
      password: password.value
    })

    store.setAuth(
      res.data.user,
      res.data.token
    )

    error.value = ''

    router.push(redirectTo)

  } catch (e: any) {
    error.value = translateServerError(
      e.response?.data?.message,
      t,
      'auth.login.error'
    )
  } finally {
    loading.value = false
  }
}

const loginAsDemo = (demoEmail: string) => {
  email.value = demoEmail
  password.value = DEMO_PASSWORD
  handleLogin(demoEmail === DEMO_ADMIN_EMAIL ? '/admin' : '/')
}

const emit = defineEmits(['switch'])

const loginWithGoogle = () => {
  window.location.href =
    import.meta.env.VITE_API_URL +
    '/api/auth/google'
}
</script>

<template>

  <div
    class="
      w-full
      max-w-[380px]
    "
  >

    <h2
      class="
        text-3xl
        font-bold
        mb-8
        text-center
      "
    >
      {{ $t('auth.login.title') }}
    </h2>

    <div
      class="
        mb-6
        rounded-xl
        border
        border-dashed
        border-gray-300
        bg-gray-50
        px-4 py-3
        text-sm
        text-gray-600
      "
    >
      <p class="font-semibold text-black mb-1">
        {{ $t('auth.demo.title') }}
      </p>

      <p>
        {{ $t('auth.demo.customer') }}:
        <span class="font-mono text-black">{{ DEMO_EMAIL }}</span>
      </p>

      <p>
        {{ $t('auth.demo.admin') }}:
        <span class="font-mono text-black">{{ DEMO_ADMIN_EMAIL }}</span>
      </p>

      <p>
        {{ $t('auth.demo.password') }}:
        <span class="font-mono text-black">{{ DEMO_PASSWORD }}</span>
      </p>

      <div class="grid grid-cols-2 gap-2 mt-3">

        <button
          type="button"
          @click="loginAsDemo(DEMO_EMAIL)"
          :disabled="loading"
          class="
            border
            bg-white
            py-2
            rounded-lg
            font-medium
            text-black
            transition
            hover:bg-gray-100
            disabled:opacity-50
          "
        >
          {{ $t('auth.demo.loginCustomer') }}
        </button>

        <button
          type="button"
          @click="loginAsDemo(DEMO_ADMIN_EMAIL)"
          :disabled="loading"
          class="
            border
            bg-white
            py-2
            rounded-lg
            font-medium
            text-black
            transition
            hover:bg-gray-100
            disabled:opacity-50
          "
        >
          {{ $t('auth.demo.loginAdmin') }}
        </button>

      </div>
    </div>

    <input
      v-model="email"
      :placeholder="$t('auth.fields.email')"
      class="
        w-full
        border
        px-4 py-3
        mb-4
        rounded-xl
        outline-none
        transition
        focus:border-black
      "
    />

    <input
      v-model="password"
      type="password"
      :placeholder="$t('auth.fields.password')"
      class="
        w-full
        border
        px-4 py-3
        mb-4
        rounded-xl
        outline-none
        transition
        focus:border-black
      "
    />

    <button
      @click="handleLogin()"
      :disabled="loading"
      class="
        w-full
        bg-black
        text-white
        py-3
        rounded-xl
        transition-all
        duration-200
        hover:bg-zinc-800
        active:scale-[0.98]
        disabled:opacity-50
      "
    >
      <span v-if="loading">
        {{ $t('auth.login.loading') }}
      </span>

      <span v-else>
        {{ $t('auth.login.submit') }}
      </span>
    </button>

    <div class="flex gap-3 mt-5">

      <button
        class="
          flex-1
          border
          py-3
          rounded-xl
          transition
          hover:bg-gray-100
        "
        @click="loginWithGoogle"
      >
        Google
      </button>

      <button
        class="
          flex-1
          border
          py-3
          rounded-xl
          transition
          hover:bg-gray-100
        "
      >
        Instagram
      </button>

    </div>

    <p
      class="
        mt-6
        text-sm
        text-center
      "
    >

      {{ $t('auth.login.noAccount') }}

      <span
        @click="emit('switch')"
        class="
          text-blue-500
          cursor-pointer
          hover:underline
        "
      >
        {{ $t('auth.login.register') }}
      </span>

    </p>

    <p
      v-if="error"
      class="
        text-red-500
        text-sm
        mt-4
        text-center
      "
    >
      {{ error }}
    </p>

  </div>

</template>