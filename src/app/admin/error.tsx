'use client';

import {AlertCircle, RefreshCw} from 'lucide-react';
import Link from 'next/link';
import {useEffect} from 'react';
import {
  adminPrimaryButtonClass,
  adminSecondaryButtonClass,
} from '@/lib/admin-form-styles';

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <AlertCircle className="size-8 text-terracotta mb-4" strokeWidth={1.75} />
      <h2 className="text-xl font-semibold text-forest mb-2">
        This page could not load
      </h2>
      <p className="text-sm text-moss max-w-md mb-8">
        Your data is safe. Check your connection and try again, or go back to
        the dashboard.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <button
          type="button"
          onClick={() => reset()}
          className={adminPrimaryButtonClass}
        >
          <RefreshCw className="w-4 h-4" />
          Try again
        </button>
        <Link
          href="/admin"
          className={adminSecondaryButtonClass}
        >
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
