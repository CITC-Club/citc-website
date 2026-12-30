'use client';

import {Menu, PanelLeftClose, PanelLeftOpen} from 'lucide-react';
import {Suspense, useEffect, useState} from 'react';
import AdminFlash from '@/components/admin/AdminFlash';
import Sidebar from '@/components/admin/Sidebar';
import ThemeToggle from '@/components/ThemeToggle';
import {adminIconButtonClass} from '@/lib/admin-form-styles';

interface Props {
  children: React.ReactNode;
  adminName: string;
  adminEmail: string;
  adminPhoto: string | null;
}

export default function AdminShell({
  children,
  adminName,
  adminEmail,
  adminPhoto,
}: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [adminPhoto]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const photoUrl = adminPhoto && !imgError ? adminPhoto : null;
  const CollapseIcon = collapsed ? PanelLeftOpen : PanelLeftClose;

  return (
    <div className="admin-shell min-h-dvh bg-alabaster text-forest font-source-sans">
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-forest focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-alabaster"
      >
        Skip to content
      </a>

      {/* Before the sidebar in the DOM, so Tab goes from the menu button into the drawer. */}
      <header
        className={`sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-stone bg-alabaster px-4 md:px-8 transition-[margin] duration-200 ease-out ${
          collapsed ? 'md:ml-16' : 'md:ml-64'
        }`}
      >
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className={`${adminIconButtonClass} -ml-2 md:hidden`}
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          aria-controls="admin-sidebar"
        >
          <Menu className="size-5" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className={`${adminIconButtonClass} -ml-2 max-md:hidden`}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <CollapseIcon className="size-5" strokeWidth={1.75} />
        </button>

        <div className="flex items-center gap-3 min-w-0">
          <ThemeToggle className={adminIconButtonClass} />
          <div className="size-8 rounded-full bg-forest flex items-center justify-center text-alabaster text-xs font-semibold overflow-hidden shrink-0">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt=""
                className="size-full object-cover"
                onError={() => setImgError(true)}
              />
            ) : (
              <span aria-hidden="true">{adminName.charAt(0).toUpperCase()}</span>
            )}
          </div>
          <div className="hidden sm:block min-w-0 max-w-56">
            <p className="text-sm font-semibold leading-tight truncate">{adminName}</p>
            <p className="text-xs text-moss truncate" title={adminEmail}>{adminEmail}</p>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-30 bg-black/40 md:hidden transition-[opacity,visibility] duration-200 ease-out ${
          mobileOpen ? '' : 'invisible opacity-0'
        }`}
        onClick={() => setMobileOpen(false)}
      />
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onNavigate={() => setMobileOpen(false)}
      />

      <div
        className={`transition-[margin] duration-200 ease-out ${
          collapsed ? 'md:ml-16' : 'md:ml-64'
        }`}
      >
        <main id="admin-main" tabIndex={-1} className="p-4 md:p-8 max-w-6xl mx-auto">
          <Suspense fallback={null}>
            <AdminFlash />
          </Suspense>
          {children}
        </main>
      </div>
    </div>
  );
}
