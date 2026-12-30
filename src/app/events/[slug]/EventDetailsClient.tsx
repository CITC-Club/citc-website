'use client';

import {Calendar, MapPin, Clock, ArrowLeft} from 'lucide-react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import EventRegistrationButton from '@/components/EventRegistrationButton';
import MediaImage from '@/components/MediaImage';
import {eventSlugFromTitle} from '@/lib/event-slug';
import type {Event} from '@/types';

interface EventDetailsClientProps {
  event: Event;
}

export default function EventDetailsClient({event}: EventDetailsClientProps) {
  const isRunning = event.status === 'running';

  return (
    <div className="min-h-screen pt-28 pb-20 bg-white dark:bg-citc-navy transition-colors duration-300">
      <div className="relative flex min-h-[40vh] w-full items-end overflow-hidden md:min-h-[50vh]">
        <MediaImage
          src={event.image}
          alt={event.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-citc-navy via-citc-navy/70 to-citc-navy/20" />

        <div className="relative py-8 md:py-12 site-container">
          <Link href="/events" className="inline-flex items-center gap-2 text-white hover:underline mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Events
          </Link>
          <div className="flex flex-wrap gap-3 mb-4">
            {event.tags?.map((tag) => (
              <span key={tag} className="text-xs font-bold px-3 py-1 rounded-full bg-citc-navy/80 text-white border border-white/30">
                {tag}
              </span>
            ))}
            <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${isRunning ? 'bg-citc-blue text-white' : 'bg-slate-700 text-slate-200'}`}>
              {event.status}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white text-balance max-w-5xl">
            {event.title}
          </h1>
        </div>
      </div>

      <div className="site-container py-12">
        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-12">
          <div className="order-1 lg:order-2 space-y-6">
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-white/10 sticky top-24 shadow-sm dark:shadow-none">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Event Details</h2>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-citc-blue-muted dark:bg-citc-blue/20 text-citc-blue">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Date</p>
                    <p className="text-slate-900 dark:text-slate-200 font-semibold">{event.date}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-citc-blue-muted dark:bg-citc-blue/20 text-citc-blue">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Time</p>
                    <p className="text-slate-900 dark:text-slate-200 font-semibold">{event.time}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-citc-blue-muted dark:bg-citc-blue/20 text-citc-blue">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Location</p>
                    <p className="text-slate-900 dark:text-slate-200 font-semibold">{event.location}</p>
                  </div>
                </div>
              </div>

              {(event.status === 'running' || event.status === 'upcoming') && event.registrationLink && (
                <div className="mt-8">
                  <EventRegistrationButton
                    href={event.registrationLink}
                    eventSlug={eventSlugFromTitle(event.title)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-citc-blue px-6 py-4 text-white font-bold transition-colors hover:bg-citc-blue/90"
                    iconClassName="w-5 h-5"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="order-2 lg:order-1 lg:col-span-2 space-y-8">
            <div className="bg-white dark:bg-slate-900/50 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 pb-3 border-b border-slate-200 dark:border-slate-700">
                About the Event
              </h2>
              <div className="markdown-content">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {event.description}
                </ReactMarkdown>
              </div>
            </div>

            {event.gallery && event.gallery.length > 0 && (
              <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Event Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {event.gallery.map((img, index) => (
                    <div key={index} className="relative aspect-video rounded-xl overflow-hidden">
                      <MediaImage
                        src={img}
                        alt={`${event.title}, photo ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
