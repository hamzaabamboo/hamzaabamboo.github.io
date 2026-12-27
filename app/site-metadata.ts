import type { Metadata } from 'next'

const title = 'hamzaabamboo'
const description = 'Portfolio of hamzaabamboo - Games, Tools, and Web Applications'

export const siteMetadata: Metadata = {
  metadataBase: new URL('https://hamzaabamboo.github.io'),
  title,
  description,
  openGraph: {
    type: 'website',
    url: '/',
    title,
    description,
    images: [{ url: '/og.jpg', width: 1200, height: 630 }]
  },
  twitter: { card: 'summary_large_image' }
}
