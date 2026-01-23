import { http, HttpResponse } from 'msw'
import { products } from './data'

export const handlers = [
  http.get('/categories', () => {
    return HttpResponse.json([
      { id: 1, name: 'Electronics' },
      { id: 2, name: 'Beauty' },
      { id: 3, name: 'Gardening' },
    ])
  }),
  http.get('/products', () => {
    return HttpResponse.json(products)
  }),

  http.get('/products/:id', ({ params }) => {
    const productId = Number(params.id)

    const product = products.find(p => p.id === productId)

    if (product) {
      return HttpResponse.json(product)
    } else {
      // Cast to any to satisfy the expected response type
      return HttpResponse.json({ message: 'Product not found' } as any, {
        status: 404,
      })
    }
  }),
]
