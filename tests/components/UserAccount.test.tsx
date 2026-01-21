import UserAccount from '../../src/components/UserAccount'
import { render, screen } from '@testing-library/react'
import type { User } from '../../src/entities'

describe('UserAccount', () => {

    it('should render Edit if user is a Admin', () => {
    const user: User = {
        id: 4,
        name: "Jeremy",
        isAdmin: true
    }
    render(<UserAccount user={user}/>)
        const button = screen.queryByRole('button', {name: /edit/i})
        expect(button).toBeInTheDocument()
        expect(button).toHaveTextContent(/edit/i)
    })

    it('should not have Edit if user is not a Admin', () => {
    const user: User = {
        id: 4,
        name: "Jeremy",
        isAdmin: false
    }
    render(<UserAccount user={user}/>)
        const button = screen.queryByRole('button')
        expect(button).not.toBeInTheDocument()
    
    })

    it('should have user name in document', () => {
    const user: User = {
        id: 4,
        name: "Jeremy",
        isAdmin: true
    }
    render(<UserAccount user={user}/>)
        expect(screen.getByText(user.name)).toBeInTheDocument()
    })

})