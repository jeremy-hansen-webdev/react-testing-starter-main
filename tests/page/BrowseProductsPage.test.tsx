/* eslint-disable no-extra-semi */
import { Theme } from '@radix-ui/themes'
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react'
import { Category, Product } from '../../src/entities'
import BrowseProducts from '../../src/pages/BrowseProductsPage'
import { CartProvider } from '../../src/providers/CartProvider'
import { db } from '../mocks/db'
import { simulateDelay, simulateError } from '../utils'

describe('BrowseProducts', () => {
  const products: Product[] = []
  const categories: Category[] = []
  beforeAll(() => {
    ;[1, 2].forEach(item => {
      const category = db.category.create({ name: 'Category' + item })
      categories.push(category)
      ;[1, 2].forEach(() => {
        products.push(db.product.create({ categoryId: category.id }))
      })
    })
  })
  afterAll(() => {
    const productIds = products.map((p: Product) => p.id)
    db.product.deleteMany({ where: { id: { in: productIds } } })
    const categoryIds = categories.map((c: Category) => c.id)
    db.product.deleteMany({ where: { id: { in: categoryIds } } })
  })
  const renderComponent = () => {
    render(
      <CartProvider>
        <Theme>
          <BrowseProducts />
        </Theme>
      </CartProvider>
    )
    return {
      getCategoriesSkeleton: () =>
        screen.queryByRole('progressbar', { name: /categories/i }),
      getProductsSkeleton: () =>
        screen.queryByRole('progressbar', { name: /products/i }),
      getCategoriesRemoved: () =>
        screen.queryByRole('progressbar', { name: /categories/i }),
    }
  }

  it('should return skeleton when loading categories', () => {
    const { getCategoriesSkeleton } = renderComponent()
    simulateDelay('/categories')
    const skeletons = getCategoriesSkeleton()
    expect(skeletons).toBeInTheDocument()
  })

  it('should remove skeleton when loading categories are loaded', async () => {
    const { getCategoriesRemoved } = renderComponent()
    await waitForElementToBeRemoved(getCategoriesRemoved)
  })

  it('should return skeleton when loading products', () => {
    const { getProductsSkeleton } = renderComponent()
    simulateDelay('/products')
    const skeletons = getProductsSkeleton()

    expect(skeletons).toBeInTheDocument()
  })
  it('should not render an error if categories cannot be fetched', async () => {
    simulateError('/categories')
    const { getCategoriesRemoved } = renderComponent()
    await waitForElementToBeRemoved(getCategoriesRemoved)
    const error = screen.queryByText(/error/i)
    expect(error).not.toBeInTheDocument()
    const combo = screen.queryByRole('combobox')
    expect(combo).not.toBeInTheDocument()
  })
  it('should render an error if products cannot be fetched', async () => {
    simulateError('/products')
    renderComponent()
    const error = await screen.findByText(/error/i)
    expect(error).toBeInTheDocument()
  })
  it('should render categories in combo box', async () => {
    renderComponent()

    const comboBox = await screen.findByRole('combobox')
    expect(comboBox).toBeInTheDocument()
  })
  it('should render products', async () => {
    renderComponent()
    const items = await screen.findAllByRole('table')
    expect(items.length).toBeGreaterThan(0)
  })
})
