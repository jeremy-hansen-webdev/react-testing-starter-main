/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import '@testing-library/jest-dom/vitest'
import { server } from './mocks/server'

import ResizeObserver from 'resize-observer-polyfill'

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

// Assign ResizeObserver polyfill to global
// @ts-expect-error - global is standard
global.ResizeObserver = ResizeObserver
