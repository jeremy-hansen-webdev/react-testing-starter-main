import { QueryClient, QueryClientProvider } from 'react-query'
import { Theme } from '@radix-ui/themes'

const AllProviders: React.FC<React.PropsWithChildren> = ({ children }) => {
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })

  return (
    <QueryClientProvider client={client}>
      <Theme>{children}</Theme>
    </QueryClientProvider>
  )
}

export default AllProviders
