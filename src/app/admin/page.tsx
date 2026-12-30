import {count, desc} from 'drizzle-orm';
import {ArrowRight, Calendar, Layers, UserPlus, Users} from 'lucide-react';
import Link from 'next/link';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import MemberAvatar from '@/components/admin/MemberAvatar';
import {db} from '@/db';
import {events, members, teams} from '@/db/schema';
import {
  adminBadgeClass,
  adminCardClass,
  adminTextLinkClass,
} from '@/lib/admin-form-styles';

export const dynamic = 'force-dynamic';

const QUICK_ACTIONS = [
  {
    label: 'New member',
    hint: 'Add someone to a team and year.',
    href: '/admin/members/new',
    icon: UserPlus,
  },
  {
    label: 'New event',
    hint: 'Publish a workshop, contest, or seminar.',
    href: '/admin/events/new',
    icon: Calendar,
  },
  {
    label: 'Manage teams',
    hint: 'Set up teams for an academic year.',
    href: '/admin/teams',
    icon: Layers,
  },
  {
    label: 'Browse members',
    hint: 'Search, filter, edit, or delete.',
    href: '/admin/members',
    icon: Users,
  },
];

export default async function AdminDashboard() {
  const [memberCount] = await db.select({count: count()}).from(members);
  const [eventCount] = await db.select({count: count()}).from(events);
  const [teamCount] = await db.select({count: count()}).from(teams);

  const recentMembers = await db
      .select()
      .from(members)
      .orderBy(desc(members.createdAt))
      .limit(5);

  const steps = [
    {
      label: 'Teams',
      count: teamCount.count,
      hint: 'Set these up first, for each academic year.',
      href: '/admin/teams',
    },
    {
      label: 'Members',
      count: memberCount.count,
      hint: 'Then add people to those teams.',
      href: '/admin/members',
    },
    {
      label: 'Events',
      count: eventCount.count,
      hint: 'Publish workshops and competitions any time.',
      href: '/admin/events',
    },
  ];

  return (
    <div>
      <AdminPageHeader
        title="Dashboard"
        description="Manage what appears on the public CITC website."
      />

      <div
        className={`${adminCardClass} grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-stone`}
      >
        {steps.map((step) => (
          <Link
            key={step.label}
            href={step.href}
            className="group p-5 sm:p-6 -outline-offset-2! transition-colors hover:bg-clay-light"
          >
            <span className="flex items-baseline justify-between gap-3">
              <span className="text-base font-semibold text-forest">{step.label}</span>
              <span className="text-2xl font-semibold text-forest tabular-nums">
                {step.count}
              </span>
            </span>
            <span className="mt-1 block text-sm text-moss">{step.hint}</span>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <section className={adminCardClass}>
          <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-stone">
            <h2 className="text-lg font-semibold text-forest">Recently added members</h2>
            <Link href="/admin/members" className={`text-sm ${adminTextLinkClass}`}>
              All members
            </Link>
          </div>
          {recentMembers.length > 0 ? (
            <ul className="divide-y divide-stone">
              {recentMembers.map((m) => (
                <li key={m.id}>
                  <Link
                    href={`/admin/members/${m.id}/edit`}
                    className="group flex items-center gap-3 px-5 sm:px-6 py-3 -outline-offset-2! transition-colors hover:bg-clay-light"
                  >
                    <MemberAvatar member={m} />
                    <span className="flex-1 min-w-0">
                      <span className="block text-sm font-semibold text-forest truncate">
                        {m.name}
                      </span>
                      <span className="block text-sm text-moss tabular-nums">{m.memberYear}</span>
                    </span>
                    <span className={adminBadgeClass}>{m.type}</span>
                    <ArrowRight
                      className="size-4 shrink-0 text-moss group-hover:text-forest"
                      strokeWidth={1.75}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-6 py-10 text-center text-sm text-moss">
              No members yet. They show up here as you add them.
            </p>
          )}
        </section>

        <section className={adminCardClass}>
          <h2 className="px-5 sm:px-6 py-4 border-b border-stone text-lg font-semibold text-forest">
            Quick actions
          </h2>
          <div className="grid sm:grid-cols-2 gap-3 p-4 sm:p-5">
            {QUICK_ACTIONS.map(({label, hint, href, icon: Icon}) => (
              <Link
                key={href}
                href={href}
                className="flex gap-3 sm:flex-col rounded-xl border border-stone p-4 transition-colors hover:border-sage hover:bg-clay-light"
              >
                <span className="size-10 shrink-0 rounded-xl bg-sage-light text-sage-dark flex items-center justify-center">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-forest">{label}</span>
                  <span className="block text-sm text-moss">{hint}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
