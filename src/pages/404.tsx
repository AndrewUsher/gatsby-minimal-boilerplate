import * as React from 'react'
import { Link, type HeadFC } from 'gatsby'

export default function NotFoundPage () {
  return (
    <main>
      <h1>Page not found</h1>
      <p>We couldn’t find this page. <Link to="/">Return home</Link></p>
    </main>
  )
}

export const Head: HeadFC = () => (
  <>
    <html lang="en" />
    <title>Page not found</title>
  </>
)
