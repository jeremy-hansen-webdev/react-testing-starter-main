import { describe, it } from 'vitest'
import { db } from './mocks/db'

describe('group', () => {
  it('exp', () => {
    const product = db.product.create()
    console.log(product)
  })
})
