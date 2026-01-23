import { useEffect, useState } from 'react'
import { Product } from '../entities'

const ProductDetail = ({ productId }: { productId: number }) => {
  const [product, setProduct] = useState<Product | undefined>(undefined)
  const [isLoading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let isCancelled = false

    async function load() {
      if (!productId) {
        setError('Invalid ProductId')
        return
      }

      setError('')
      setProduct(undefined)
      setLoading(true)

      try {
        const res = await fetch('/products/' + productId)

        // ✅ 404 => not found UI (no error UI)
        if (res.status === 404) {
          if (!isCancelled) setProduct(undefined)
          return
        }

        // ✅ other errors => error UI
        if (!res.ok) {
          throw new Error(`Request failed (${res.status})`)
        }

        const data = (await res.json()) as Product
        if (!isCancelled) setProduct(data)
      } catch (err) {
        if (!isCancelled) setError((err as Error).message)
      } finally {
        if (!isCancelled) setLoading(false)
      }
    }

    load()
    return () => {
      isCancelled = true
    }
  }, [productId]) // ✅ include productId

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>
  if (!product) return <div>The given product was not found.</div>

  return (
    <div>
      <h1>Product Detail</h1>
      <div>Name: {product.name}</div>
      <div>Price: ${product.price}</div>
    </div>
  )
}

export default ProductDetail
