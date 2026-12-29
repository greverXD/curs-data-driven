<script setup lang="ts">
import { ref, watch } from 'vue'

import {
  register,
  verify,
  resendCode
} from './api'

import { useAuthStore } from '../../store/auth'
import { useRouter } from 'vue-router'

import validator from 'validator'
import { translateServerError } from './errors'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const store = useAuthStore()
const router = useRouter()

const error = ref('')
const success = ref('')

const email = ref('')
const password = ref('')
const name = ref('')
const code = ref('')

const loading = ref(false)

const step = ref<
  'register' | 'verify'
>('register')

const emailError = ref('')
const passwordError = ref('')

watch(email, () => {
  emailError.value = ''
  error.value = ''
})

watch(password, () => {
  passwordError.value = ''
  error.value = ''
})

const validate = () => {
  emailError.value = ''
  passwordError.value = ''

  let isValid = true

  if (!validator.isEmail(email.value)) {
    emailError.value = t('auth.errors.invalidEmail')

    isValid = false
  }

  if (
    !password.value ||
    password.value.length < 6
  ) {
    passwordError.value = t('auth.register.minPassword')

    isValid = false
  }

  return isValid
}

const handleRegister = async () => {
  if (loading.value) return

  error.value = ''
  success.value = ''

  if (!validate()) return

  loading.value = true

  try {
    const res = await register({
      email: email.value,
      password: password.value
    })

    if (res.data.isResend) {
      success.value = t('auth.register.codeResent')
    } else {
      success.value = t('auth.register.checkEmail')
    }

    step.value = 'verify'

    startTimer()

  } catch (e: any) {
    error.value = translateServerError(
      e.response?.data?.message,
      t,
      'auth.register.error'
    )
  } finally {
    loading.value = false
  }
}

const handleVerify = async () => {
  try {
    const res = await verify({
      email: email.value,
      code: code.value
    })

    store.setAuth(
      res.data.user,
      res.data.token
    )

    router.push('/')

  } catch (e: any) {
    error.value = translateServerError(
      e.response?.data?.message,
      t,
      'auth.errors.invalidCode'
    )
  }
}

const timer = ref(10)
const canResend = ref(false)

let interval: any = null

const startTimer = () => {
  timer.value = 10
  canResend.value = false

  interval = setInterval(() => {
    timer.value--

    if (timer.value <= 0) {
      clearInterval(interval)
      canResend.value = true
    }
  }, 1000)
}

const handleResend = async () => {
  try {
    await resendCode(email.value)

    startTimer()

  } catch (e) {
    error.value = t('auth.register.sendError')
  }
}

const emit = defineEmits(['switch'])

const handleGoogleLogin = () => {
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

    <template v-if="step === 'register'">

      <h2
        class="
          text-3xl
          font-bold
          mb-8
          text-center
        "
      >
        {{ $t('auth.register.title') }}
      </h2>

      <p
        class="
          mb-6
          rounded-xl
          border
          border-amber-200
          bg-amber-50
          px-4 py-3
          text-sm
          text-amber-900
        "
      >
        {{ $t('auth.register.demoNote') }}
        <span
          @click="emit('switch')"
          class="
            font-medium
            underline
            cursor-pointer
          "
        >{{ $t('auth.register.demoNoteLink') }}</span>.
      </p>

      <form
        @submit.prevent="handleRegister"
      >

        <input
          v-model="name"
          :placeholder="$t('auth.fields.name')"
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
          v-model="email"
          :placeholder="$t('auth.fields.email')"
          :class="[
            'w-full px-4 py-3 mb-1 rounded-xl border outline-none transition',
            emailError
              ? 'border-red-500'
              : 'border-gray-300 focus:border-black'
          ]"
        />

        <p
          v-if="emailError"
          class="
            text-red-500
            text-sm
            mb-3
          "
        >
          {{ emailError }}
        </p>

        <input
          v-model="password"
          type="password"
          :placeholder="$t('auth.fields.password')"
          :class="[
            'w-full px-4 py-3 mb-1 rounded-xl border outline-none transition',
            passwordError
              ? 'border-red-500'
              : 'border-gray-300 focus:border-black'
          ]"
        />

        <p
          v-if="passwordError"
          class="
            text-red-500
            text-sm
            mb-3
          "
        >
          {{ passwordError }}
        </p>
        <button
          type="submit"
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
            mt-2
          "
        >

          <span v-if="loading">
            {{ $t('auth.register.creating') }}
          </span>

          <span v-else>
            {{ $t('auth.register.submit') }}
          </span>

        </button>

        <p
          v-if="success"
          class="
            text-green-500
            text-sm
            mt-4
            text-center
          "
        >
          {{ success }}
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

      </form>

    </template>

    <template v-else>

      <h2
        class="
          text-3xl
          font-bold
          mb-6
          text-center
        "
      >
        {{ $t('auth.register.confirmTitle') }}
      </h2>

      <p
        class="
          text-sm
          text-gray-500
          mb-4
          text-center
        "
      >
        {{ $t('auth.register.codeSent', { email }) }}
      </p>

      <input
        v-model="code"
        :placeholder="$t('auth.fields.code')"
        class="
          w-full
          border
          px-4 py-3
          mb-4
          rounded-xl
          outline-none
          focus:border-black
        "
      />

      <button
        @click="handleVerify"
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
        "
      >
        {{ $t('auth.register.confirm') }}
      </button>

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

      <p
        class="
          text-sm
          mt-4
          text-center
          text-gray-500
        "
      >

        <span v-if="!canResend">
          {{ $t('auth.register.resendIn', { seconds: timer }) }}
        </span>

        <span
          v-else
          @click="handleResend"
          class="
            text-blue-500
            cursor-pointer
            hover:underline
          "
        >
          {{ $t('auth.register.resend') }}
        </span>

      </p>

    </template>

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
        @click="handleGoogleLogin"
      >
        Google
      </button>



    </div>

    <p
      class="
        mt-6
        text-sm
        text-center
      "
    >

      {{ $t('auth.register.haveAccount') }}

      <span
        @click="emit('switch')"
        class="
          text-blue-500
          cursor-pointer
          hover:underline
        "
      >
        {{ $t('auth.register.login') }}
      </span>

    </p>

  </div>

</template>