<template>

  <div>

    <div class="mb-6">

      <h2 class="text-2xl font-bold">
        {{ $t('account.settings.title') }}
      </h2>

      <p class="text-gray-500 mt-1">
        {{ $t('account.settings.subtitle') }}
      </p>

    </div>

    <div class="space-y-4">

      <div
        class="
          border
          rounded-2xl
          p-5
          flex
          items-center
          justify-between
          gap-4
        "
      >

        <div>

          <p class="font-semibold">
            {{ $t('account.settings.emailNotifications') }}
          </p>

          <p class="text-gray-400 text-sm mt-1">
            {{ $t('account.settings.emailNotificationsText') }}
          </p>

        </div>

        <input
          type="checkbox"
          class="w-5 h-5"
        />

      </div>



    </div>

  </div>

</template>