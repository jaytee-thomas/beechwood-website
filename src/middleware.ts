import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Switch: true = every visitor sees the "Under Construction" page.
// Set to false (then redeploy) to bring the full site back.
const UNDER_CONSTRUCTION = true

export function middleware(request: NextRequest) {
  if (!UNDER_CONSTRUCTION) return NextResponse.next()
  const path = request.nextUrl.pathname
  if (path === '/under-construction') return NextResponse.next()
  return NextResponse.rewrite(new URL('/under-construction', request.url))
}

// Skip images, icons and Next.js internal files so the logo still loads.
export const config = {
  matcher: ['/((?!_next|logos|products/.*\\.|favicon|apple-touch-icon|icon\\.png|logo\\.png).*)'],
}
