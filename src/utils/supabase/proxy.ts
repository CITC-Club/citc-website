import {createServerClient} from '@supabase/ssr';
import {type NextRequest, NextResponse} from 'next/server';
import {getSupabaseAnonKey, getSupabaseUrl} from '@/lib/env';

export function createProxySupabaseClient(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(getSupabaseUrl(), getSupabaseAnonKey(), {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        const previousCookies = supabaseResponse.cookies.getAll();
        cookiesToSet.forEach(({name, value}) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({request});
        previousCookies.forEach((cookie) => supabaseResponse.cookies.set(cookie));
        cookiesToSet.forEach(({name, value, options}) =>
          supabaseResponse.cookies.set(name, value, options),
        );
      },
    },
  });

  return {
    supabase,
    getResponse: () => supabaseResponse,
  };
}
