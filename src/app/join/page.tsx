'use client';

import {useEffect} from 'react';

interface TallyWindow extends Window {
  Tally?: { loadEmbeds: () => void };
}

export default function JoinClubPage() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://tally.so/widgets/embed.js';
    script.async = true;
    script.onload = () => {
      if (typeof window !== 'undefined' && (window as TallyWindow).Tally) {
        (window as TallyWindow).Tally?.loadEmbeds();
      }
    };
    document.body.appendChild(script);
    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-citc-navy transition-colors duration-300 pt-32 pb-16 md:pt-40 px-4">
      <div className="mx-auto w-full max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-citc-navy md:text-5xl dark:text-white">
          Join the club
        </h1>
        <p className="mt-4 mb-8 text-lg text-slate-600 dark:text-slate-400">
          Open to NCIT students. Fill in the form below to apply.
        </p>
        <iframe
          data-tally-src="https://tally.so/embed/yP4Dep?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
          loading="lazy"
          width="100%"
          height="100%"
          frameBorder="0"
          marginHeight={0}
          marginWidth={0}
          title="CITC membership form"
          className="tally-embed rounded-2xl dark:invert"
          style={{minHeight: '600px'}}
        />
      </div>
    </div>
  );
}
