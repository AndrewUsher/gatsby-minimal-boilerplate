import type { HeadFC, PageProps } from 'gatsby'
import * as React from 'react'

const IndexPage: React.FC<PageProps> = () => (
  <main>
    <h1>Gatsby minimal boilerplate</h1>
    <p>Start editing <code>src/pages/index.tsx</code> to make this page yours.</p>
  </main>
)

export default IndexPage

export const Head: HeadFC = () => (
  <>
    <html lang="en" />
    <title>Gatsby minimal boilerplate</title>
    <meta name="description" content="A minimal Gatsby starter with TypeScript, React and pnpm." />
  </>
)
