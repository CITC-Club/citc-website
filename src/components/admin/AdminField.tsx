import type {ReactNode} from 'react';
import {adminHintClass, adminLabelClass} from '@/lib/admin-form-styles';

interface AdminFieldProps {
  label: string;
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Labels the single control passed as children by wrapping it. */
export default function AdminField({label, hint, className, children}: AdminFieldProps) {
  return (
    <div className={className}>
      <label className="block">
        <span className={adminLabelClass}>{label}</span>
        {children}
      </label>
      {hint ? <p className={adminHintClass}>{hint}</p> : null}
    </div>
  );
}
