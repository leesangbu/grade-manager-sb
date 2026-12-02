import { NextResponse, type NextRequest } from 'next/server'

export function proxy(req: NextRequest) {
  const auth = req.headers.get('authorization') ?? ''
  if (auth.startsWith('Basic ')) {
    const pw = atob(auth.slice(6)).split(':').slice(1).join(':')
    if (pw === process.env.DASHBOARD_PASSWORD) return NextResponse.next()
  }
  return new NextResponse('Login required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="GradeManager"' },
  })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
