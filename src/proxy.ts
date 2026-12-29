import {type NextRequest, NextResponse} from 'next/server';
import {createProxySupabaseClient} from '@/utils/supabase/proxy';

function copyResponseCookies(source: NextResponse, target: NextResponse) {
  source.cookies.getAll().forEach((cookie) => {
    target.cookies.set(cookie);
  });
  return target;
}

export async function proxy(request: NextRequest) {
  const {supabase, getResponse} = createProxySupabaseClient(request);
  const {
    data: {user},
  } = await supabase.auth.getUser();

  const supabaseResponse = getResponse();
  const {pathname} = request.nextUrl;

  if (pathname.startsWith('/api/') && !user) {
    return copyResponseCookies(
        supabaseResponse,
        NextResponse.json({error: 'Unauthorized'}, {status: 401}),
    );
  }

  if (pathname.startsWith('/admin') && !user) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/login';
    loginUrl.search = '';
    const status =
      request.method === 'GET' || request.method === 'HEAD' ? 307 : 303;
    return copyResponseCookies(
        supabaseResponse,
        NextResponse.redirect(loginUrl, status),
    );
  }

  return supabaseResponse;
}

export const config = {
  matcher: ['/admin/:path*', '/login', '/api/:path*'],
};
