'use client';

import {ExternalLink, LogOut} from 'lucide-react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {ADMIN_NAV_ITEMS, isAdminNavActive} from '@/lib/admin-nav';

interface SidebarProps {
  /** Icon-only rail; applies from `md` up. */
  collapsed: boolean;
  /** Drawer state below `md`. */
  mobileOpen: boolean;
  onNavigate: () => void;
}

const itemClass =
  'flex w-full items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors';

export default function Sidebar({collapsed, mobileOpen, onNavigate}: SidebarProps) {
  const pathname = usePathname();
  const labelClass = collapsed ? 'truncate md:sr-only' : 'truncate';

  return (
    <aside
      id="admin-sidebar"
      className={`fixed left-0 top-0 z-40 flex h-dvh w-64 flex-col bg-surface border-r border-stone overflow-hidden transition-[width,translate,visibility] duration-200 ease-out ${
        collapsed ? 'md:w-16' : ''
      } ${mobileOpen ? '' : 'max-md:invisible max-md:-translate-x-full'}`}
    >
      <div className="flex items-center gap-3 h-16 px-4 border-b border-stone shrink-0">
        <div
          aria-hidden="true"
          className="size-8 rounded-xl bg-forest flex items-center justify-center text-alabaster font-bold text-sm shrink-0"
        >
          C
        </div>
        <span className={`text-sm font-semibold text-forest ${labelClass}`}>CITC Admin</span>
      </div>

      <nav
        aria-label="Admin"
        className="flex flex-1 flex-col gap-1 px-2 py-4 overflow-y-auto overscroll-contain"
      >
        {ADMIN_NAV_ITEMS.map((item) => {
          const isActive = isAdminNavActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              title={collapsed ? item.label : undefined}
              aria-current={isActive ? 'page' : undefined}
              className={`${itemClass} ${
                isActive ?
                  'bg-sage-light text-forest' :
                  'text-moss hover:bg-clay-light hover:text-forest'
              }`}
            >
              <Icon className="size-5 shrink-0" strokeWidth={1.75} />
              <span className={labelClass}>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="flex flex-col gap-1 px-2 py-3 border-t border-stone shrink-0">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          title={collapsed ? 'View website' : undefined}
          className={`${itemClass} text-moss hover:bg-clay-light hover:text-forest`}
        >
          <ExternalLink className="size-5 shrink-0" strokeWidth={1.75} />
          <span className={labelClass}>View website</span>
        </a>
        <form action="/admin/logout" method="POST">
          <button
            type="submit"
            title={collapsed ? 'Sign out' : undefined}
            className={`${itemClass} text-moss hover:bg-clay-light hover:text-forest cursor-pointer`}
          >
            <LogOut className="size-5 shrink-0" strokeWidth={1.75} />
            <span className={labelClass}>Sign out</span>
          </button>
        </form>
      </div>
    </aside>
  );
}
