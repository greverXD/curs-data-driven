import prisma from '../../config/db'
import { Prisma } from '@prisma/client'
import { redis } from '../../config/redis'
const clearProductCaches = async () => {
  await redis.del('popular_products')
  await redis.del('new_products')
  await redis.del('sale_products')
}
export const getAll = async () => {
  return prisma.product.findMany({
    include: {
      variants: true
    }
  })
}

export const getById = async (id: string) => {
  const cacheKey = `product:${id}`

  try {
    const cachedProduct = await redis.get(cacheKey)

    if (cachedProduct) {
      console.log('Redis HIT')
      return JSON.parse(cachedProduct)
    }
  } catch (error) {
    console.error('Redis GET error:', error)
  }

  console.log('Redis MISS')

  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      variants: true
    }
  })

  if (product) {
    try {
      await redis.set(
        cacheKey,
        JSON.stringify(product),
        {
          EX: 3600
        }
      )
    } catch (error) {
      console.error('Redis SET error:', error)
    }
  }

  return product
}
export const getPopular = async () => {
  const cacheKeyPopular = 'popular_poduct'
  try{
    const cachedProductPopular = await redis.get(cacheKeyPopular)
    if(cachedProductPopular){
      console.log("Redis Hit")
      return JSON.parse(cachedProductPopular)
    }
  }catch(error){
    console.log('Redis Get eror:', error)
  }
  
  const topProducts =
    await prisma.orderItem.groupBy({
      by: ['productId'],

      _sum: {
        quantity: true
      },

      orderBy: {
        _sum: {
          quantity: 'desc'
        }
      },

      take: 8


    })


  const products = await Promise.all(
    topProducts.map(async item => {
      return prisma.product.findUnique({
        where: {
          id: item.productId
        },

        include: {
          variants: true
        }
      })
    })
  )

  try {
    await redis.set(
      cacheKeyPopular,
      JSON.stringify(products),
      {
        EX: 3600
      }
    )
  } catch (error) {
    console.error('Redis SET error:', error)
  }

  return products
}
export const getNew = async () => {
  const cacheKeyNew = 'new_products'
  try{
    const cachedProductNew = await redis.get(cacheKeyNew)
    if(cachedProductNew){
      console.log("Redis Hit")
      return JSON.parse(cachedProductNew)
    }
  }catch(error){
    console.log('Redis Get eror:', error)
  }
  const products =  prisma.product.findMany({
    orderBy: {
      createdAt: 'desc'
    },

    take: 4,

    include: {
      variants: true
    }
  })
  try {
    await redis.set(
      cacheKeyNew,
      JSON.stringify(products),
      {
        EX: 3600
      }
    )
  } catch (error) {
    console.error('Redis SET error:', error)
  }

  return products
}
export const getSale = async () => {
  const cacheKeySale = 'sale_products'
  try{
    const cachedProductSale = await redis.get(cacheKeySale)
    if(cachedProductSale){
      console.log("Redis Hit")
      return JSON.parse(cachedProductSale)
    }
  }catch(error){
    console.log('Redis Get eror:', error)
  }
  const products =  prisma.product.findMany({
    where: {
      discountPercent: {
        gte: 20
      }
    },

    include: {
      variants: true
    }
  })
    try {
    await redis.set(
      cacheKeySale,
      JSON.stringify(products),
      {
        EX: 3600
      }
    )
  } catch (error) {
    console.error('Redis SET error:', error)
  }

  return products
}
export const create = async (data: any) => {
  const products =  prisma.product.create({
    data: {
      title: data.title,

      description: data.description,

      category: data.category,

      discountPercent:
        Number(data.discountPercent),

      variants: {
        create: data.variants.map(
          (variant: any) => ({
            size: variant.size,

            color: variant.color,

            price: Number(variant.price),

            stock: Number(variant.stock),

            image: variant.image
          })
        )
      }
    },

    include: {
      variants: true
    }
  })

  await clearProductCaches()

  return products
}

export const update = async (
  id: string,
  data: Prisma.ProductUpdateInput
) => {
  const products = await prisma.product.update({
    where: { id },
    data
  })

  await clearProductCaches()

  return products
}

export const remove = async (id: string) => {
  const products = await prisma.product.delete({
    where: { id }
  })

  await clearProductCaches()

  return products
}