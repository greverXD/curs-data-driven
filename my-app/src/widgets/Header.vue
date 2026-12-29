<script setup lang="ts">
import { useAuthStore } from '../store/auth'
import { useRouter } from 'vue-router'
import { computed, watch, ref } from 'vue'
import { useCartStore } from '../store/cart'
import LocaleSwitcher from '../features/locale/LocaleSwitcher.vue'

const cart = useCartStore()
const auth = useAuthStore()
const router = useRouter()

const isAuth = computed(() => !!auth.token)

const isMenuOpen = ref(false)

const handleLogout = () => {
  auth.logout()
  router.push('/')
  isMenuOpen.value = false
}

const closeMenu = () => {
  isMenuOpen.value = false
}

watch(
  () => cart.isOpen,
  (val) => {
    document.body.style.overflow = val ? 'hidden' : 'auto'
  }
)

watch(isMenuOpen, (val) => {
  document.body.style.overflow = val ? 'hidden' : 'auto'
})
</script>

<template>

  <header class="sticky top-0 z-50 bg-white border-b">

    <div class="flex justify-between items-center px-4 md:px-8 h-[80px]">

      <div class="flex items-center gap-6">

        <h1 class="font-bold text-xl shrink-0">
          MyShop
        </h1>

        <nav class="hidden md:flex gap-4 text-gray-600">

          <router-link to="/">
            {{ $t('nav.home') }}
          </router-link>

          <router-link to="/catalog">
            {{ $t('nav.catalog') }}
          </router-link>

          <router-link to="/new">
            {{ $t('nav.new') }}
          </router-link>

          <router-link to="/sale">
            {{ $t('nav.sale') }}
          </router-link>

        </nav>

      </div>

      <div class="flex items-center gap-4 text-xl">

        <div class="hidden md:flex items-center gap-4">

          <LocaleSwitcher />

          <button class="hover:scale-110 transition">
            🔍
          </button>

          <template v-if="isAuth">

            <button @click="handleLogout">
              {{ $t('nav.logout') }}
            </button>

            <router-link to="/account">
              👤
            </router-link>

          </template>

          <template v-else>

            <router-link to="/auth">
              {{ $t('nav.login') }}
            </router-link>

          </template>

        </div>

        <button
          @click="cart.openCart()"
          class="relative hover:scale-110 transition"
        >
          🛒

          <span
            v-if="cart.items.length"
            class="
              absolute
              -top-2
              -right-2
              bg-red-500
              text-white
              text-xs
              rounded-full
              w-5 h-5
              flex items-center justify-center
            "
          >
            {{ cart.items.length }}
          </span>

        </button>

        <button
          class="md:hidden text-3xl"
          @click="isMenuOpen = true"
        >
          ☰
        </button>

      </div>

    </div>

    <transition name="fade">

      <div
        v-if="isMenuOpen"
        class="fixed inset-0 bg-black/50 z-[90]"
        @click="closeMenu"
      />

    </transition>

    <transition name="slide">

      <div
        v-if="isMenuOpen"
        class="
          fixed
          top-0
          right-0
          h-full
          w-[280px]
          bg-white
          z-[100]
          shadow-2xl
          p-6
          flex
          flex-col
        "
      >

        <div class="flex items-center justify-between mb-10">

          <h2 class="text-2xl font-bold">
            {{ $t('nav.menu') }}
          </h2>

          <button
            class="text-3xl"
            @click="closeMenu"
          >
            ✕
          </button>

        </div>

        <LocaleSwitcher class="mb-8 self-start w-fit" />

        <nav class="flex flex-col gap-6 text-lg">

          <router-link to="/" @click="closeMenu">
            {{ $t('nav.home') }}
          </router-link>

          <router-link to="/catalog" @click="closeMenu">
            {{ $t('nav.catalog') }}
          </router-link>

          <router-link to="/new" @click="closeMenu">
            {{ $t('nav.new') }}
          </router-link>

          <router-link to="/sale" @click="closeMenu">
            {{ $t('nav.sale') }}
          </router-link>

          <template v-if="isAuth">

            <router-link
              to="/account"
              @click="closeMenu"
            >
              {{ $t('nav.account') }}
            </router-link>

            <button
              class="text-left"
              @click="cart.openCart(); closeMenu()"
            >
              {{ $t('nav.cart') }}
            </button>

            <button
              class="text-left text-red-500"
              @click="handleLogout"
            >
              {{ $t('nav.logout') }}
            </button>

          </template>

          <template v-else>

            <router-link
              to="/auth"
              @click="closeMenu"
            >
              {{ $t('nav.login') }}
            </router-link>

          </template>

        </nav>

      </div>

    </transition>

  </header>

</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>