'use client';

import {useRef} from 'react';
import {useInView} from 'framer-motion';

interface RevealGridProps {
  className: string;
  children: React.ReactNode;
}

/** Fades its children up in a short stagger the first time it scrolls into view. */
export default function RevealGrid({className, children}: RevealGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {once: true, margin: '-50px'});

  return (
    <div
      ref={ref}
      data-inview={inView || undefined}
      className={`reveal-grid ${className}`}
    >
      {children}
    </div>
  );
}
