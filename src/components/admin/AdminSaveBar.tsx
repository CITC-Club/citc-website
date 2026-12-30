import {Loader2} from 'lucide-react';
import Link from 'next/link';
import AdminAlert from '@/components/admin/AdminAlert';
import {
  adminPrimaryButtonClass,
  adminSecondaryButtonClass,
} from '@/lib/admin-form-styles';

interface AdminSaveBarProps {
  label: string;
  saving: boolean;
  uploading: boolean;
  error: string;
  cancelHref: string;
}

/** Sticks to the bottom of long forms, so the save error shows where the user clicked. */
export default function AdminSaveBar({
  label,
  saving,
  uploading,
  error,
  cancelHref,
}: AdminSaveBarProps) {
  return (
    <div className="sticky bottom-0 z-10 border-t border-stone bg-alabaster py-4">
      {error ? (
        <AdminAlert
          dismissible={false}
          variant="error"
          title="Could not save"
          message={error}
          className="mb-4"
        />
      ) : null}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={saving || uploading}
          className={adminPrimaryButtonClass}
        >
          {saving ? <Loader2 className="size-4 animate-spin" /> : null}
          {saving ? 'Saving…' : uploading ? 'Uploading image…' : label}
        </button>
        <Link href={cancelHref} className={adminSecondaryButtonClass}>
          Cancel
        </Link>
      </div>
    </div>
  );
}
