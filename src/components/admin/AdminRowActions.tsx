'use client';

import {Pencil, Trash2} from 'lucide-react';
import Link from 'next/link';
import {useState} from 'react';
import {
  adminDangerButtonClass,
  adminIconButtonClass,
  adminQuietButtonClass,
} from '@/lib/admin-form-styles';

interface AdminRowActionsProps {
  name: string;
  editHref: string;
  /** API route that deletes the row and redirects back to the list. */
  deleteAction: string;
}

export default function AdminRowActions({
  name,
  editHref,
  deleteAction,
}: AdminRowActionsProps) {
  const [confirming, setConfirming] = useState(false);

  if (confirming) {
    return (
      <div className="flex items-center justify-end gap-1">
        <form action={deleteAction} method="POST">
          <button
            type="submit"
            className={adminDangerButtonClass}
            aria-label={`Delete ${name} permanently`}
          >
            Delete
          </button>
        </form>
        <button
          type="button"
          autoFocus
          onClick={() => setConfirming(false)}
          className={adminQuietButtonClass}
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-end">
      <Link href={editHref} className={adminIconButtonClass} aria-label={`Edit ${name}`}>
        <Pencil className="size-4" />
      </Link>
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className={`${adminIconButtonClass} hover:text-terracotta`}
        aria-label={`Delete ${name}`}
      >
        <Trash2 className="size-4" />
      </button>
    </div>
  );
}
