import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react'
import { delay, http, HttpResponse } from 'msw'
import { server } from '../mocks/server'
import BrowseProducts from '../../src/pages/BrowseProductsPage'
import { Theme } from '@radix-ui/themes'

describe('BrowseProducts', () => {
  const renderComponent = () => {
    render(
      <Theme>
        <BrowseProducts />
      </Theme>
    )
  }

  it('should return skeleton when loading categories', () => {
    renderComponent()
    server.use(
      http.get('/categories', async () => {
        await delay()
        return HttpResponse.json([])
      })
    )
    expect(
      screen.getByRole('progressbar', { name: /categories/i })
    ).toBeInTheDocument()
  })

  it('should remove skeleton when loading categories are loaded', async () => {
    renderComponent()
    await waitForElementToBeRemoved(() =>
      screen.queryByRole('progressbar', { name: /categories/i })
    )
  })

  it('should return skeleton when loading products', () => {
    renderComponent()
    server.use(
      http.get('/products', async () => {
        await delay()
        return HttpResponse.json([])
      })
    )
    const skeletons = screen.getByRole('progressbar', { name: /products/i })

    expect(skeletons).toBeInTheDocument()
  })
})
