'use client';

import {useEffect, useRef} from 'react';
import {X} from 'lucide-react';
import {motion} from 'framer-motion';
import MemberProfileContent from '@/components/MemberProfileContent';
import type {Member, Team} from '@/types';

interface MemberProfileModalProps {
  member: Member | null;
  team: Team | null;
  open: boolean;
  onClose: () => void;
}

export default function MemberProfileModal({
  member,
  team,
  open,
  onClose,
}: MemberProfileModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog?.showModal();

    return () => {
      document.body.style.overflow = prevOverflow;
      dialog?.close();
      // React has already removed the dialog, so the browser won't restore focus.
      opener?.focus({preventScroll: true});
    };
  }, [open]);

  if (!open || !member) return null;

  return (
    <motion.dialog
      ref={dialogRef}
      aria-labelledby="member-profile-title"
      className="mx-auto mt-auto mb-0 w-full max-w-full sm:my-auto sm:max-w-2xl max-h-[92dvh] sm:max-h-[88dvh] overflow-y-auto overscroll-contain rounded-t-2xl sm:rounded-2xl bg-white dark:bg-citc-navy shadow-2xl border border-slate-200 dark:border-white/10 backdrop:bg-slate-900/60 backdrop:backdrop-blur-sm"
      initial={{opacity: 0, y: 24}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.25, ease: 'easeOut'}}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        // Only the backdrop targets the dialog element itself.
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sticky top-0 z-20 flex justify-end p-3 sm:p-4 bg-white/90 dark:bg-citc-navy/90 backdrop-blur-md border-b border-slate-100 dark:border-white/5">
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl text-slate-500 hover:text-citc-navy dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="p-5 sm:p-8 pt-2">
        <MemberProfileContent member={member} team={team} />
      </div>
    </motion.dialog>
  );
}
