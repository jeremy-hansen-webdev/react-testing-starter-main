import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react'
import ProductDetail from '../../src/components/ProductDetail'
import { server } from '../mocks/server'
import { delay, http, HttpResponse } from 'msw'
import { db } from '../mocks/db'

describe('ProductDetail', () => {
  let productId: number
  beforeAll(() => {
    const product = db.product.create()
    productId = product.id
  })
  afterAll(() => {
    db.product.delete({ where: { id: { equals: productId } } })
  })

  it('should render product if product details', async () => {
    const product = db.product.findFirst({
      where: { id: { equals: productId } },
    })
    render(<ProductDetail productId={productId} />)
    expect(
      await screen.findByText(new RegExp(product!.name))
    ).toBeInTheDocument()
    expect(
      await screen.findByText(new RegExp(String(product!.price)))
    ).toBeInTheDocument()
  })

  it('should render not found if productId doesnt exist', async () => {
    server.use(http.get('/products/id', () => HttpResponse.json(null)))
    render(<ProductDetail productId={1} />)
    const result = await screen.findByText(/not found/i)
    expect(result).toBeInTheDocument()
  })

  it('should render an error for invalid product id', async () => {
    server.use(http.get('/products/id', () => HttpResponse.error()))
    render(<ProductDetail productId={0} />)
    const error = await screen.findByText(/error/i)
    expect(error).toBeInTheDocument()
  })

  it('should render loading when products are loading', async () => {
    server.use(
      http.get('/products/id', async () => {
        await delay()
        return HttpResponse.json([])
      })
    )
    render(<ProductDetail productId={1} />)

    expect(await screen.findByText(/loading/i)).toBeInTheDocument()
  })

  it('should not render loading when products are loaded', async () => {
    render(<ProductDetail productId={productId} />)
    await waitForElementToBeRemoved(() => screen.queryByText(/loading/i))
  })

  it('should not render loading if error accures', async () => {
    server.use(http.get('/products/id', () => HttpResponse.error()))
    render(<ProductDetail productId={productId} />)
    await waitForElementToBeRemoved(() => screen.queryByText(/loading/i))
  })
})
