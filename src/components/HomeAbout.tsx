import Link from 'next/link';
import {ArrowRight} from 'lucide-react';
import RevealGrid from '@/components/RevealGrid';
import {SITE_CONFIG} from '@/lib/site-config';

const tiles = [
  {
    href: '/events',
    layout: 'md:col-start-1 md:row-start-1 md:row-span-2',
    eyebrow: 'Workshops',
    title: 'Multi-day sessions in the lab',
    body: 'Embedded systems, IoT, and web builds. Recent workshops ran in NCIT Room 125.',
    cta: 'Browse workshops',
    image: '/home/workshop.avif',
    imageClass: 'h-52 w-full md:h-auto md:min-h-52 md:flex-1 md:basis-0',
  },
  {
    href: '/events',
    layout: 'md:col-start-2 md:col-span-2 md:row-start-1 md:flex-row-reverse',
    eyebrow: 'Competitions',
    title: 'Club-run contests',
    body: 'Structured challenges like Prompt to Image with real judging and prizes.',
    cta: 'Browse competitions',
    image: '/home/competition.avif',
    imageClass: 'h-52 w-full md:h-auto md:min-h-52 md:w-1/2',
  },
  {
    href: '/team',
    layout: 'md:col-start-2 md:row-start-2',
    eyebrow: 'People',
    title: 'Students who organize it',
    body: 'Mentors, executives, and advisors from comp eng who book the room and run the night.',
    cta: 'Meet the team',
  },
  {
    href: '/join',
    layout: 'md:col-start-3 md:row-start-2',
    eyebrow: 'Join',
    title: 'Open to NCIT students',
    body: 'Show up for the next workshop or competition. No prior club membership required.',
    cta: 'Join the club',
  },
];

export default function HomeAbout() {
  return (
    <section className="bg-white pt-8 pb-16 md:pt-12 md:pb-24 dark:bg-citc-navy">
      <div className="site-container">
        <h2 className="text-center text-3xl font-bold tracking-tight text-citc-navy md:text-4xl dark:text-white">
          What we do
        </h2>
        <p className="mt-3 text-center text-lg text-slate-600 dark:text-slate-400">
          {SITE_CONFIG.name} is run by computer engineering students.
        </p>

        <RevealGrid className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-3">
          {tiles.map((tile) => (
            <Link
              key={tile.title}
              href={tile.href}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition-colors hover:border-citc-blue/50 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-white/30 ${tile.layout}`}
            >
              {tile.image && (
                <img
                  src={tile.image}
                  alt=""
                  loading="lazy"
                  className={`shrink-0 object-cover ${tile.imageClass}`}
                />
              )}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold tracking-wider text-citc-blue uppercase">
                  {tile.eyebrow}
                </p>
                <h3 className="mt-2 text-xl font-bold text-citc-navy dark:text-white">
                  {tile.title}
                </h3>
                <p className="mt-2 leading-relaxed text-pretty text-slate-600 dark:text-slate-400">
                  {tile.body}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-citc-navy transition-colors group-hover:text-citc-blue dark:text-white">
                  {tile.cta}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </div>
            </Link>
          ))}
        </RevealGrid>
      </div>
    </section>
  );
}
