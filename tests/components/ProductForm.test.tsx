/* eslint-disable no-extra-semi */
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react'
import ProductForm from '../../src/components/ProductForm'
import AllProviders from '../AllProviders'
import { Category } from '../../src/entities'
import { db } from '../mocks/db'

describe('ProductForm', () => {
  const categories: Category[] = []
  beforeAll(() => {
    ;[1, 2].forEach(() => {
      const category = db.category.create({ name: 'Category' })
      categories.push(category)
      console.log(category)
    })
  })
  afterAll(() => {
    const categoryIds = categories.map(c => c.id)
    db.category.deleteMany({ where: { id: { in: categoryIds } } })
  })
  it('should render form fields', async () => {
    render(<ProductForm onSubmit={vi.fn()} />, { wrapper: AllProviders })

    await waitForElementToBeRemoved(() => screen.queryByText(/loading/i))

    expect(screen.getByPlaceholderText(/name/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/price/i)).toBeInTheDocument()
    const comboBox = screen.getByRole('combobox', { name: /category/i })
    expect(comboBox).toBeInTheDocument()

    
  })
})
