import Greet from '../../src/components/Greet'
import { render, screen } from '@testing-library/react'



describe('Greet', () => {
    it('should render Hello with the name is provided', () => {
        render(<Greet name="Jeremy" />)

        const heading = screen.getByRole('heading')
        expect(heading).toBeInTheDocument()
        expect(heading).toHaveTextContent(/hello/i)
    })

    it('should render login button when name is not provided', () => {
        render(<Greet />)

        const heading = screen.getByRole('button')
        expect(heading).toBeInTheDocument()
        expect(heading).toHaveTextContent(/login/i)
    })
})