import { Theme } from '@radix-ui/themes'
import { render } from '@testing-library/react'
import OrderStatusSelector from '../../src/components/OrderStatusSelector'

describe('OrderStatusSelector', () => {
  it('should render New as the default value', () => {
    render(
      <Theme>
        <OrderStatusSelector onChange={vi.fn()} />
      </Theme>
    )
  })
})
