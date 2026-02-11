import { GlobalStyle } from '@styles/GlobalStyle'
import type { Metadata } from 'next'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: 'Drive',
  description: 'Drive Web',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>
          <GlobalStyle />
          {children}
          </Providers>
      </body>
    </html>
  )
}
