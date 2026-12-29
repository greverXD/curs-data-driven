<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { formatPrice, getDiscountPrice } from '../../lib/pricing'
import api from '../../api/axios'
import { CATEGORIES, categoryLabel } from '../../lib/categories'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const products = ref<any[]>([])

const loading = ref(true)
const categories = CATEGORIES.map((category) => category.value)

const actionError = ref('')

const showActionError = (e: any) => {
  actionError.value =
    e?.response?.data?.code === 'DEMO_READ_ONLY'
      ? t('admin.demo.readOnlyError')
      : t('admin.products.error')
}
const form = ref({
  title: '',
  description: '',
  category: '',

  discountPercent: 0,

  variants: [
    {
      size: '',
      color: '',
      price: 0,
      stock: 0,
      image: ''
    }
  ]
})

const loadProducts = async () => {
  const res = await api.get('/products')

  products.value = res.data
}

onMounted(async () => {
  await loadProducts()

  loading.value = false
})

const createProduct = async () => {
  if (form.value.discountPercent > 100) {
    form.value.discountPercent = 100
  }

  if (form.value.discountPercent < 0) {
    form.value.discountPercent = 0
  }

  actionError.value = ''

  try {
    await api.post('/products', form.value)
  } catch (e) {
    showActionError(e)
    return
  }

  await loadProducts()

  form.value = {
    title: '',
    description: '',
    category: '',

    discountPercent: 0,

    variants: [
      {
        size: '',
        color: '',
        price: 0,
        stock: 0,
        image: ''
      }
    ]
  }
}

const deleteProduct = async (id: string) => {
  actionError.value = ''

  try {
    await api.delete(`/products/${id}`)
  } catch (e) {
    showActionError(e)
    return
  }

  await loadProducts()
}

const addVariant = () => {
  form.value.variants.push({
    size: '',
    color: '',
    price: 0,
    stock: 0,
    image: ''
  })
}

const uploadImage = async (
  e: Event,
  index: number
) => {
  const target =
    e.target as HTMLInputElement

  if (!target.files?.[0]) return

  const formData = new FormData()

  formData.append(
    'image',
    target.files[0]
  )

  actionError.value = ''

  try {
    const res = await api.post(
      '/upload',
      formData,
      {
        headers: {
          'Content-Type':
            'multipart/form-data'
        }
      }
    )

    form.value.variants[index].image =
      res.data.url
  } catch (e) {
    showActionError(e)
  }
}
</script>

<template>

  <div v-if="loading">
    {{ $t('admin.products.loading') }}
  </div>

  <div
    v-else
    class="space-y-10"
  >

    <div
      class="
        bg-white
        rounded-2xl
        border
        p-4 md:p-6
      "
    >

      <h2 class="text-3xl font-bold mb-6">
        {{ $t('admin.products.create') }}
      </h2>

      <p
        v-if="actionError"
        class="mb-4 rounded-xl bg-red-50 text-red-600 px-4 py-3 text-sm"
      >
        {{ actionError }}
      </p>

      <div
        class="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-4
        "
      >

        <input
          v-model="form.title"
          :placeholder="$t('admin.products.title')"
          class="border p-3 rounded-xl"
        />

        <select
  v-model="form.category"
  class="border p-3 rounded-xl"
>
  <option disabled value="">
    {{ $t('admin.products.selectCategory') }}
  </option>

  <option
    v-for="category in categories"
    :key="category"
    :value="category"
  >
    {{ categoryLabel(category, $t) }}
  </option>
</select>

        <textarea
          v-model="form.description"
          :placeholder="$t('admin.products.description')"
          class="
            border
            p-3
            rounded-xl
            md:col-span-2
          "
        />

<input
  v-model="form.discountPercent"
  type="number"
  min="0"
  max="100"
  :placeholder="$t('admin.products.discount')"
  class="border p-3 rounded-xl"
/>

      </div>

      <div class="mt-8">

        <div
          v-for="(variant, index) in form.variants"
          :key="index"
          class="
            border
            rounded-2xl
            p-4
            mb-4
          "
        >

          <h3 class="font-bold mb-4">
            {{ $t('admin.products.variant', { n: index + 1 }) }}
          </h3>

          <div
            class="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-4
            "
          >

            <input
              v-model="variant.size"
              :placeholder="$t('admin.products.size')"
              class="border p-3 rounded-xl"
            />

            <input
              v-model="variant.color"
              :placeholder="$t('admin.products.color')"
              class="border p-3 rounded-xl"
            />

            <input
              v-model="variant.price"
              type="number"
              :placeholder="$t('admin.products.price')"
              class="border p-3 rounded-xl"
            />

            <input
              v-model="variant.stock"
              type="number"
              :placeholder="$t('admin.products.stock')"
              class="border p-3 rounded-xl"
            />

            <div class="md:col-span-2">

              <input
                type="file"
                @change="
                  uploadImage($event, index)
                "
              />

              <img
                v-if="variant.image"
                :src="variant.image"
                class="
                  w-32 h-32
                  object-cover
                  mt-4
                  rounded-xl
                "
              />

            </div>

          </div>

        </div>

        <button
          @click="addVariant"
          class="
            border
            px-4 py-2
            rounded-xl
          "
        >
          {{ $t('admin.products.addVariant') }}
        </button>

      </div>

      <button
        @click="createProduct"
        class="
          mt-8
          bg-black
          text-white
          px-6 py-3
          rounded-2xl
          w-full md:w-auto
        "
      >
        {{ $t('admin.products.createButton') }}
      </button>

    </div>

    <div
      class="
        bg-white
        rounded-2xl
        border
        p-4 md:p-6
      "
    >

      <h2 class="text-3xl font-bold mb-6">
        {{ $t('admin.products.list') }}
      </h2>

      <div
        v-for="product in products"
        :key="product.id"
        class="border-b py-6"
      >

        <div
          class="
            flex
            flex-col
            md:flex-row
            md:justify-between
            gap-4
          "
        >

          <div>

            <h3 class="text-2xl font-bold">
              {{ product.title }}
            </h3>

            <p class="text-gray-500">
              {{ categoryLabel(product.category, $t) }}
            </p>

            <p class="mt-2">
              {{ $t('admin.products.discountValue', { percent: product.discountPercent }) }}
            </p>

          </div>

          <button
            @click="deleteProduct(product.id)"
            class="
              text-red-500
              text-left
              md:text-right
            "
          >
            {{ $t('admin.products.delete') }}
          </button>

        </div>

        
        <div class="mt-4 space-y-3">

          <div
            v-for="variant in product.variants"
            :key="variant.id"
            class="
              border
              rounded-xl
              p-3
              flex
              flex-col
              md:flex-row
              md:justify-between
              gap-2
            "
          >

            <div>
              {{ variant.size }}
              /
              {{ variant.color }}
            </div>

            <div>
              {{
                formatPrice(
                  getDiscountPrice(
                    variant.price,
                    product.discountPercent
                  )
                )
              }}
            </div>

            <div>
              {{ $t('admin.products.stockValue', { count: variant.stock }) }}
            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

</template>