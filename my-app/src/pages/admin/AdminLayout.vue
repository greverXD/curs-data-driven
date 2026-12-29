<script setup lang="ts">
import { ref, watch } from 'vue'

import AdminSidebar from '../../widgets/admin/AdminSidebar.vue'
import AdminTopbar from '../../widgets/admin/AdminTopbar.vue'
import { useAuthStore } from '../../store/auth'

const auth = useAuthStore()

const isSidebarOpen = ref(false)

watch(isSidebarOpen, (val) => {
  document.body.style.overflow = val ? 'hidden' : 'auto'
})
</script>

<template>

  <div class="min-h-screen bg-[#f5f7fb] flex">

    <div class="hidden lg:block">
      <AdminSidebar />
    </div>

    <transition name="fade">

      <div
        v-if="isSidebarOpen"
        class="fixed inset-0 bg-black/50 z-[90] lg:hidden"
        @click="isSidebarOpen = false"
      />

    </transition>

    <transition name="slide">

      <div
        v-if="isSidebarOpen"
        class="fixed left-0 top-0 z-[100] lg:hidden"
      >
        <AdminSidebar @close="isSidebarOpen = false" />
      </div>

    </transition>

    <div class="flex-1 flex flex-col overflow-hidden">

      <AdminTopbar
        @openSidebar="isSidebarOpen = true"
      />

      <main
        class="
          flex-1
          p-4 md:p-6
          overflow-y-auto
        "
      >
        <p
          v-if="auth.user?.readOnly"
          class="
            mb-4
            rounded-xl
            border
            border-amber-200
            bg-amber-50
            px-4 py-3
            text-sm
            text-amber-900
          "
        >
          {{ $t('admin.demo.banner') }}
        </p>

        <router-view />
      </main>

    </div>

  </div>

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
  transform: translateX(-100%);
}
</style>