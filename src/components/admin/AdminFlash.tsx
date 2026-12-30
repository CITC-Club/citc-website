'use client';

import {useRouter, useSearchParams} from 'next/navigation';
import {useEffect, useState} from 'react';
import AdminAlert from '@/components/admin/AdminAlert';

const MESSAGES: Record<string, { variant: 'success' | 'error'; message: string }> =
  {
    saved: {variant: 'success', message: 'Your changes are live on the public site.'},
    created: {variant: 'success', message: 'It is now on the public site.'},
    deleted: {variant: 'success', message: 'It no longer appears on the public site.'},
    unauthorized: {
      variant: 'error',
      message: 'Your session expired. Please sign in again.',
    },
    team_has_members: {
      variant: 'error',
      message:
        'This team still has members. Move or delete those members before removing the team.',
    },
    delete_failed: {
      variant: 'error',
      message: 'Could not complete the delete. Please try again.',
    },
  };

const TITLES: Record<string, string> = {
  saved: 'Changes saved',
  created: 'Created',
  deleted: 'Deleted',
};

export default function AdminFlash() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const flash = searchParams.get('flash');
  const custom = searchParams.get('msg');
  const [shown, setShown] = useState(flash);

  useEffect(() => {
    setShown(flash);
  }, [flash]);

  useEffect(() => {
    // Errors stay until dismissed; only confirmations clear themselves.
    if (!flash || MESSAGES[flash]?.variant !== 'success') return;
    const url = new URL(window.location.href);
    url.searchParams.delete('flash');
    url.searchParams.delete('msg');
    const t = window.setTimeout(() => {
      router.replace(url.pathname + url.search, {scroll: false});
    }, 8000);
    return () => window.clearTimeout(t);
  }, [flash, router]);

  if (!shown) return null;

  if (custom) {
    return (
      <AdminAlert
        variant="error"
        title="Something went wrong"
        message={custom}
      />
    );
  }

  const preset = MESSAGES[shown];
  if (!preset) return null;

  return (
    <AdminAlert
      variant={preset.variant}
      title={TITLES[shown] ?? 'Action needed'}
      message={preset.message}
    />
  );
}
