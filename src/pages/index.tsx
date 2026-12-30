import type { HeadFC, PageProps } from 'gatsby'
import * as React from 'react'

const IndexPage: React.FC<PageProps> = () => (
  <main>
    <h1>Gatsby starter with TypeScript</h1>
    <p>Edit <code>src/pages/index.tsx</code> and save the file to see your changes.</p>
  </main>
)

export default IndexPage

export const Head: HeadFC = () => (
  <>
    <html lang="en" />
    <title>Gatsby starter with TypeScript</title>
    <meta name="description" content="Start a Gatsby site with React and TypeScript. Use pnpm to run it locally or build it for production." />
  </>
)
