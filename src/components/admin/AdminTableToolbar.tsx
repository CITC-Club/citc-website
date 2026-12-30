import {ChevronDown, Search} from 'lucide-react';
import type {ReactNode} from 'react';
import {adminInputClass} from '@/lib/admin-form-styles';

interface AdminTableToolbarProps {
  searchLabel: string;
  placeholder: string;
  search: string;
  onSearch: (value: string) => void;
  /** `AdminFilterSelect`s. */
  children: ReactNode;
}

export default function AdminTableToolbar({
  searchLabel,
  placeholder,
  search,
  onSearch,
  children,
}: AdminTableToolbarProps) {
  return (
    <div className="flex flex-col lg:flex-row gap-3 p-4 sm:px-6 border-b border-stone">
      <div className="relative flex-1">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-moss pointer-events-none" />
        <input
          type="search"
          aria-label={searchLabel}
          placeholder={placeholder}
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className={`${adminInputClass} pl-10`}
        />
      </div>
      <div className="grid grid-cols-2 lg:flex gap-3">{children}</div>
    </div>
  );
}

interface AdminFilterSelectProps {
  label: string;
  value: string | number | null;
  onChange: (value: string) => void;
  children: ReactNode;
}

export function AdminFilterSelect({
  label,
  value,
  onChange,
  children,
}: AdminFilterSelectProps) {
  return (
    <div className="relative min-w-0">
      <select
        aria-label={label}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className={`${adminInputClass} appearance-none pr-9 truncate cursor-pointer`}
      >
        {children}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-moss pointer-events-none" />
    </div>
  );
}
