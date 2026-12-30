import type {ReactNode} from 'react';
import Link from 'next/link';
import {adminPrimaryButtonClass} from '@/lib/admin-form-styles';

interface AdminPrimaryButtonProps {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
}

export default function AdminPrimaryButton({
  href,
  children,
  icon,
}: AdminPrimaryButtonProps) {
  return (
    <Link href={href} className={adminPrimaryButtonClass}>
      {icon}
      {children}
    </Link>
  );
}
