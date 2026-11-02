import { forwardRef } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { toCanonicalPath } from '../../lib/canonicalPath.js'

// P0 SEO: Link react-router dengan `to` string internal dinormalkan ke path canonical (trailing slash).
const CanonicalLink = forwardRef(function CanonicalLink({ to, ...props }, ref) {
  return <RouterLink ref={ref} to={toCanonicalPath(to)} {...props} />
})

export default CanonicalLink
