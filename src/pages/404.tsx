import * as React from 'react'
import { Link, type HeadFC } from 'gatsby'

export default function NotFoundPage () {
  return (
    <main>
      <h1>Page not found</h1>
      <p>Check the address or <Link to="/">go to the homepage</Link>.</p>
    </main>
  )
}

export const Head: HeadFC = () => (
  <>
    <html lang="en" />
    <title>Page not found</title>
  </>
)
