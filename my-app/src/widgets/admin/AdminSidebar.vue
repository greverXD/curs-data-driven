<script setup lang="ts">
defineEmits(['close'])

const links = [
  {
    title: 'admin.nav.overview',
    path: '/admin'
  },
  {
    title: 'admin.nav.market',
    path: '/admin/market'
  },
  {
    title: 'admin.nav.orders',
    path: '/admin/orders'
  },
  {
    title: 'admin.nav.customers',
    path: '/admin/customers'
  },
  {
    title: 'admin.nav.geography',
    path: '/admin/geography'
  },
  {
    title: 'admin.nav.analytics',
    path: '/admin/analytics'
  },
  {
    title: 'admin.nav.products',
    path: '/admin/products'
  },
  {
    title: 'admin.nav.settings',
    path: '/admin/settings'
  }
]
</script>

<template>

  <aside
    class="
      w-[280px]
      h-screen
      bg-white
      border-r
      border-gray-200
      flex
      flex-col
    "
  >

    <div
      class="
        h-[72px]
        flex
        items-center
        justify-between
        px-6
        border-b
        border-gray-200
      "
    >

      <h1 class="text-2xl font-bold">
        {{ $t('admin.sidebarTitle') }}
      </h1>

      <button
        class="lg:hidden text-3xl"
        @click="$emit('close')"
      >
        ✕
      </button>

    </div>

    <nav
      class="
        flex-1
        p-4
        flex
        flex-col
        gap-2
        overflow-y-auto
      "
    >

      <router-link
        v-for="link in links"
        :key="link.path"
        :to="link.path"
        class="
          px-4
          py-3
          rounded-xl
          transition-all
          duration-200
          text-gray-700
          hover:bg-black
          hover:text-white
        "
      >
        {{ $t(link.title) }}
      </router-link>

    </nav>

  </aside>

</template>

<style scoped>
.router-link-active {
  background: black;
  color: white;
}
</style>