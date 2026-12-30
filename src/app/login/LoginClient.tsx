'use client';

import {ChevronRight, Eye, EyeOff} from 'lucide-react';
import {useRouter} from 'next/navigation';
import {useRef, useState} from 'react';
import CitcLogo from '@/components/CitcLogo';
import ThemeToggle from '@/components/ThemeToggle';
import {createBrowserSupabaseClient} from '@/utils/supabase/client';

const inputClass =
  'w-full min-h-[46px] rounded-[10px] border border-[#8A8A96] dark:border-[#6A6A78] bg-[#F1F1F4] dark:bg-[#16161A] px-3 text-base sm:text-sm placeholder:text-[#6B6B76] dark:placeholder:text-[#9DA3B4] focus:bg-white dark:focus:bg-[#0B0B0D] transition-colors duration-150 outline-offset-2 focus-visible:outline-2 focus-visible:outline-citc-blue dark:focus-visible:outline-[#7eb3ff]';

const iconButtonClass =
  'grid place-items-center text-[#6B6B76] dark:text-[#9DA3B4] hover:text-[#18181B] dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-2 outline-offset-2 focus-visible:outline-citc-blue dark:focus-visible:outline-[#7eb3ff]';

const labelClass = 'block mb-1.5 text-[13px] font-semibold text-[#6B6B76] dark:text-[#9DA3B4]';

function loginErrorMessage(error: { name: string; code?: string; message: string }) {
  if (error.code === 'invalid_credentials') return 'Wrong email or password.';
  if (error.name === 'AuthRetryableFetchError') {
    return 'Cannot reach the service. Check your internet and try again.';
  }
  return error.message;
}

export default function LoginClient() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const supabase = createBrowserSupabaseClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const {error: authError} = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(loginErrorMessage(authError));
      setLoading(false);
      passwordRef.current?.focus();
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        cardRef.current?.animate(
            [0, -6, 6, -6, 6, 0].map((x) => ({transform: `translateX(${x}px)`})),
            400,
        );
      }
      return;
    }

    router.push('/admin');
    router.refresh();
  };

  return (
    <main className="min-h-dvh grid place-items-center p-6 bg-[#F5F5F7] dark:bg-black text-[#18181B] dark:text-[#F2F3F7] transition-colors duration-300">
      <div
        ref={cardRef}
        className="w-full max-w-[940px] md:min-h-[560px] grid md:grid-cols-[1.05fr_1fr] overflow-hidden rounded-3xl border border-[#E6E6EA] dark:border-[#24242A] bg-white dark:bg-[#0B0B0D] shadow-[0_30px_70px_-30px_rgb(10_20_40/0.25)] transition-[opacity,translate,scale,background-color,border-color] duration-300 ease-out starting:opacity-0 starting:translate-y-3.5 starting:scale-[0.985]"
      >
        <div className="flex flex-col justify-between gap-6 m-2 p-7 rounded-2xl bg-[#E7F0FB] dark:bg-[#0A1E3A] transition-colors duration-300">
          <div className="flex items-center gap-2.5">
            <CitcLogo variant="mark" className="size-8 shrink-0" />
            <div>
              <p className="text-sm font-bold leading-tight">CITC</p>
              <p className="text-xs text-[#5C5C67] dark:text-[#9DA3B4]">Admin dashboard</p>
            </div>
          </div>
          <CitcLogo className="w-36 md:w-[78%] max-w-80 mx-auto max-md:mb-3" />
          <div className="hidden md:block max-w-[320px]">
            <p className="text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-balance">
              Computer Engineering Innovation &amp; Tech Club
            </p>
            <p className="mt-1.5 text-[13px] text-[#5C5C67] dark:text-[#9DA3B4]">
              Sign in to manage CITC website
            </p>
          </div>
        </div>

        <div className="relative flex flex-col justify-center px-6 pt-8 pb-9 md:px-11 md:py-12">
          <ThemeToggle
            className={`${iconButtonClass} absolute top-4 right-4 size-[38px] rounded-full border border-[#E6E6EA] dark:border-[#24242A] hover:bg-[#F1F1F4] dark:hover:bg-[#16161A]`}
          />
          <p className="mb-2.5 text-center text-[13px] text-[#6B6B76] dark:text-[#9DA3B4]">
            Admin
          </p>
          <h1 className="mb-7 text-center text-[28px] font-semibold leading-tight tracking-[-0.015em]">
            Welcome back
          </h1>

          {/* POST: if scripts fail to load, a GET form would put the password in the URL. */}
          <form method="post" onSubmit={handleLogin} className="space-y-3">
            <div>
              <label htmlFor="email" className={labelClass}>Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                autoComplete="username"
                autoFocus
                required
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="password" className={labelClass}>Password</label>
              <div className="relative">
                <input
                  ref={passwordRef}
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  autoComplete="current-password"
                  required
                  className={`${inputClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((show) => !show)}
                  aria-label="Show password"
                  aria-pressed={showPassword}
                  className={`${iconButtonClass} absolute right-[5px] top-[5px] size-9 rounded-lg`}
                >
                  {showPassword ? (
                    <EyeOff className="size-[18px]" />
                  ) : (
                    <Eye className="size-[18px]" />
                  )}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-5 w-full min-h-[46px] flex items-center justify-center gap-1.5 rounded-[10px] bg-[#18181B] text-white dark:bg-[#F2F3F7] dark:text-black hover:bg-[#2E2E33] dark:hover:bg-white text-sm font-semibold cursor-pointer transition-[background-color,scale] duration-150 enabled:active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed outline-offset-2 focus-visible:outline-2 focus-visible:outline-citc-blue dark:focus-visible:outline-[#7eb3ff]"
            >
              {loading ? 'Signing in…' : 'Sign in'}
              {loading ? null : <ChevronRight className="size-4" strokeWidth={2.2} />}
            </button>
          </form>
          <p
            role="alert"
            className="mt-3.5 min-h-5 text-center text-[13px] font-semibold text-[#C8353B] dark:text-[#FF8A8F]"
          >
            {error}
          </p>
        </div>
      </div>
    </main>
  );
}
