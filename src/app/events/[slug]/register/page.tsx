import type {Metadata} from 'next';
import {db} from '@/db';
import {events} from '@/db/schema';
import {notFound, redirect} from 'next/navigation';
import {createPageMetadata} from '@/lib/seo';
import {eventPath, findEventBySlug} from '@/lib/event-slug';
import RegisterClient from './RegisterClient';

export const dynamic = 'force-dynamic';

type PageProps = {
  params: Promise<{ slug: string }>;
};

async function loadEvent(slug: string) {
  return findEventBySlug(await db.select().from(events), slug);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const {slug} = await params;
  const event = await loadEvent(slug);
  if (!event) {
    return {title: 'Event not found | CITC'};
  }

  return createPageMetadata({
    title: `Register for ${event.title} | CITC`,
    description: `Register for ${event.title} - Computer Engineering Innovation & Tech Club (CITC)`,
    path: `${eventPath(event)}/register`,
  });
}

export default async function EventRegisterPage({params}: PageProps) {
  const {slug} = await params;
  const event = await loadEvent(slug);
  if (!event) notFound();
  if (event.registrationLink && !event.registrationLink.includes('tally.so')) {
    redirect(event.registrationLink);
  }

  return <RegisterClient event={event} />;
}
