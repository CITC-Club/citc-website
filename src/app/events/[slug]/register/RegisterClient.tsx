'use client';

import Link from 'next/link';
import Script from 'next/script';
import {motion} from 'framer-motion';
import {ArrowLeft, Loader2} from 'lucide-react';
import type {Event} from '@/types';
import {eventPath} from '@/lib/event-slug';

interface TallyWindow extends Window {
  Tally?: { loadEmbeds: () => void };
}

interface RegisterClientProps {
  event: Event;
}

export default function RegisterClient({event}: RegisterClientProps) {
  const backPath = eventPath(event);

  if (!event.registrationLink) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-slate-50 dark:bg-citc-navy flex items-center justify-center">
        <div className="text-center p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-white/10 max-w-md w-full shadow-md">
          <p className="text-red-500 dark:text-red-400 font-medium mb-4">
            Registration link is missing or invalid.
          </p>
          <Link
            href={backPath}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-citc-blue text-white font-bold hover:bg-citc-blue/90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Go Back to Event
          </Link>
        </div>
      </div>
    );
  }

  // Accepts tally.so/r/ID, /embed/ID or /ID and keeps any query params.
  const embedUrl = new URL(
      event.registrationLink.replace(
          /^.*?tally\.so\/(?:r\/|embed\/)?/,
          'https://tally.so/embed/',
      ),
  );
  embedUrl.searchParams.set('hideTitle', '1');
  embedUrl.searchParams.set('dynamicHeight', '1');

  return (
    <div className="min-h-screen pt-32 pb-20 bg-slate-50 dark:bg-citc-navy transition-colors duration-300">
      <Script
        src="https://tally.so/widgets/embed.js"
        onReady={() => (window as TallyWindow).Tally?.loadEmbeds()}
      />

      <div className="site-container max-w-3xl">
        {/* Navigation & Header */}
        <div className="mb-8">
          <Link
            href={backPath}
            className="inline-flex items-center gap-2 text-slate-500 hover:text-citc-blue dark:text-slate-400 dark:hover:text-white mb-6 transition-colors group font-semibold"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Event Details</span>
          </Link>

          <motion.div
            initial={{opacity: 0, y: 15}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4}}
            className="bg-white dark:bg-slate-900/50 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none"
          >
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-citc-blue/10 text-citc-blue dark:bg-citc-blue/20 dark:text-citc-blue-muted border border-citc-blue/10 uppercase tracking-wider">
              Registration
            </span>
            <h1 className="text-2xl md:text-3.5xl font-extrabold text-slate-900 dark:text-white mt-4">
              {event.title}
            </h1>
          </motion.div>
        </div>

        {/* Embedded Form Container */}
        <motion.div
          initial={{opacity: 0, scale: 0.98}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.4, delay: 0.1}}
          className="relative bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden w-full"
        >
          {/* Sits behind the iframe, which covers it once the form paints. */}
          <div className="absolute inset-x-0 top-0 h-[650px] flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 text-citc-blue animate-spin mb-4" />
            <p className="text-sm text-slate-500 font-medium animate-pulse">
              Loading registration form...
            </p>
          </div>

          <iframe
            src={embedUrl.toString()}
            className="relative block w-full min-h-[650px] border-0"
            title={`Register for ${event.title}`}
          />
        </motion.div>
      </div>
    </div>
  );
}
