<template>
  <footer
    class="
      px-4 md:px-8
      py-10
      bg-black
      text-white
      grid
      grid-cols-1
      sm:grid-cols-2
      md:grid-cols-4
      gap-8
    "
  >

    <div>
      <h3 class="font-bold text-xl mb-2">
        MyShop
      </h3>

      <p class="text-gray-400">
        {{ $t('footer.tagline') }}
      </p>
    </div>

    <div>
      <h4 class="mb-3 font-semibold">
        {{ $t('footer.info') }}
      </h4>

      <ul class="text-gray-400 space-y-2">

        <li>
          <router-link to="/about">
            {{ $t('footer.faq') }}
          </router-link>
        </li>

        <li>
          <router-link to="/delivery">
            {{ $t('footer.delivery') }}
          </router-link>
        </li>

        <li>
          <router-link to="/return">
            {{ $t('footer.returns') }}
          </router-link>
        </li>

        <li>
          <router-link to="/contact">
            {{ $t('footer.contacts') }}
          </router-link>
        </li>

      </ul>
    </div>

    <div>
      <h4 class="mb-3 font-semibold">
        {{ $t('footer.help') }}
      </h4>

      <ul class="text-gray-400 space-y-2">

        <li>
          <router-link to="/about">
            {{ $t('footer.faqShort') }}
          </router-link>
        </li>

        <li>
          <router-link to="/payment">
            {{ $t('footer.payment') }}
          </router-link>
        </li>

        <li>
          <router-link to="/track">
            {{ $t('footer.track') }}
          </router-link>
        </li>

      </ul>
    </div>

    <div>
      <h4 class="mb-3 font-semibold">
        {{ $t('footer.social') }}
      </h4>

      <ul class="text-gray-400 space-y-2">

        <li class="hover:text-white transition cursor-pointer">
          Instagram
        </li>

        <li class="hover:text-white transition cursor-pointer">
          Telegram
        </li>

      </ul>
    </div>

  </footer>
</template>