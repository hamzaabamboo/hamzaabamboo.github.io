import type { Metadata } from 'next'
import { siteMetadata } from '../site-metadata'

export const metadata: Metadata = siteMetadata

export default function RootPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/en" />
      <a href="/en">hamzaabamboo</a>
    </>
  )
}
