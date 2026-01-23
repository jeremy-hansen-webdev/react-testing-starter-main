import { render, screen } from '@testing-library/react'
import ProductDetail from '../../src/components/ProductDetail'

describe('ProductDetail', () => {
  it('should render no product found if id not found', async () => {
    render(<ProductDetail productId={1} />)
    expect(await screen.findByText(/product 1/i)).toBeInTheDocument()
  })
})
