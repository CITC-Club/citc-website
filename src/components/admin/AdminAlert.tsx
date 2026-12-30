'use client';

import {AlertCircle, CheckCircle2, Info, X} from 'lucide-react';
import {type ReactNode, useState} from 'react';

type AlertVariant = 'success' | 'error' | 'info';

const styles: Record<
  AlertVariant,
  { box: string; iconColor: string; icon: typeof CheckCircle2 }
> = {
  success: {
    box: 'bg-sage-light border-sage/40',
    iconColor: 'text-sage-dark',
    icon: CheckCircle2,
  },
  error: {
    box: 'bg-terracotta/10 border-terracotta/40',
    iconColor: 'text-terracotta',
    icon: AlertCircle,
  },
  info: {
    box: 'bg-clay-light border-stone',
    iconColor: 'text-moss',
    icon: Info,
  },
};

interface AdminAlertProps {
  variant: AlertVariant;
  title?: string;
  message: ReactNode;
  dismissible?: boolean;
  className?: string;
}

export default function AdminAlert({
  variant,
  title,
  message,
  dismissible = true,
  className = 'mb-6',
}: AdminAlertProps) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  const Icon = styles[variant].icon;

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`flex gap-3 rounded-xl border px-4 py-3 text-forest transition-[opacity,translate] duration-200 ease-out starting:opacity-0 starting:-translate-y-1 ${styles[variant].box} ${className}`}
    >
      <Icon className={`size-5 shrink-0 ${styles[variant].iconColor}`} strokeWidth={1.75} />
      <div className="flex-1 min-w-0 text-sm">
        {title ? <p className="font-semibold mb-0.5">{title}</p> : null}
        <p className="text-pretty">{message}</p>
      </div>
      {dismissible ? (
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="shrink-0 -my-1 size-7 inline-flex items-center justify-center rounded-lg hover:bg-forest/10 transition-colors cursor-pointer"
          aria-label="Dismiss"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}
