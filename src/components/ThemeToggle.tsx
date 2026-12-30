'use client';

import {useEffect} from 'react';
import {Sun, Moon} from 'lucide-react';

const DEFAULT_CLASS =
  'press p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-yellow-400 hover:bg-slate-300 dark:hover:bg-slate-700 shadow-md ring-1 ring-slate-900/5 dark:ring-white/10';

export default function ThemeToggle({className = DEFAULT_CLASS}: { className?: string }) {
  useEffect(() => {
    const stored = localStorage.getItem('theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  };

  return (
    <button
      onClick={toggleTheme}
      className={className}
      aria-label="Toggle Theme"
    >
      {/* Both stay mounted and the .dark class picks one, so the swap can cross-fade. */}
      <span className="grid *:col-start-1 *:row-start-1 *:transition-[opacity,scale,rotate] *:duration-200 *:ease-out">
        <Sun className="w-5 h-5 dark:opacity-0 dark:scale-75 dark:rotate-45" />
        <Moon className="w-5 h-5 opacity-0 scale-75 -rotate-45 dark:opacity-100 dark:scale-100 dark:rotate-0" />
      </span>
    </button>
  );
}
