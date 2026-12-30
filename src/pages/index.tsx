import type { HeadFC, PageProps } from 'gatsby'
import * as React from 'react'

const IndexPage: React.FC<PageProps> = () => <main>Hello</main>

export default IndexPage

export const Head: HeadFC = () => (
  <>
    <html lang="en" />
    <title>Gatsby minimal boilerplate</title>
    <meta name="description" content="A minimal Gatsby starter with TypeScript, React and pnpm." />
  </>
)
