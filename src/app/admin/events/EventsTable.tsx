'use client';

import Link from 'next/link';
import {useState} from 'react';
import MediaImage from '@/components/MediaImage';
import AdminRowActions from '@/components/admin/AdminRowActions';
import AdminTableToolbar, {AdminFilterSelect} from '@/components/admin/AdminTableToolbar';
import {
  adminBadgeClass,
  adminTdClass,
  adminTextLinkClass,
  adminThClass,
} from '@/lib/admin-form-styles';
import {resolveMediaUrl} from '@/lib/media';
import {resolveAcademicYear, sortYearsDesc} from '@/lib/years';
import type {Event} from '@/types';

interface Props {
  events: Event[];
}

const STATUS_CLASS: Record<Event['status'], string> = {
  running: 'bg-forest! text-alabaster!',
  upcoming: 'bg-sage-light!',
  past: 'text-moss!',
};

function StatusBadge({status}: { status: Event['status'] }) {
  return (
    <span className={`${adminBadgeClass} capitalize ${STATUS_CLASS[status]}`}>{status}</span>
  );
}

export default function EventsTable({events}: Props) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const years = sortYearsDesc(events.map((e) => resolveAcademicYear(e.academicYear)));
  const [yearFilter, setYearFilter] = useState<number | null>(
    years.length > 0 ? years[0] : new Date().getFullYear(),
  );

  const filtered = events.filter((e) => {
    if (statusFilter && e.status !== statusFilter) return false;
    if (yearFilter && resolveAcademicYear(e.academicYear) !== yearFilter) {
      return false;
    }
    if (search) {
      const s = search.toLowerCase();
      return (
        e.title.toLowerCase().includes(s) ||
        e.location.toLowerCase().includes(s)
      );
    }
    return true;
  });

  const clearFilters = () => {
    setSearch('');
    setYearFilter(null);
    setStatusFilter(null);
  };

  return (
    <div>
      <AdminTableToolbar
        searchLabel="Search events"
        placeholder="Title or location"
        search={search}
        onSearch={setSearch}
      >
        <AdminFilterSelect
          label="Filter by academic year"
          value={yearFilter}
          onChange={(value) => setYearFilter(value ? Number(value) : null)}
        >
          <option value="">All years</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </AdminFilterSelect>
        <AdminFilterSelect
          label="Filter by status"
          value={statusFilter}
          onChange={(value) => setStatusFilter(value || null)}
        >
          <option value="">All statuses</option>
          <option value="running">Running</option>
          <option value="upcoming">Upcoming</option>
          <option value="past">Past</option>
        </AdminFilterSelect>
      </AdminTableToolbar>

      {filtered.length > 0 ? (
        <table className="w-full border-collapse">
          <thead className="max-lg:sr-only">
            <tr className="border-b border-stone">
              <th className={adminThClass}>Event</th>
              <th className={`${adminThClass} max-lg:hidden`}>Date and time</th>
              <th className={`${adminThClass} max-xl:hidden`}>Location</th>
              <th className={`${adminThClass} max-lg:hidden`}>Status</th>
              <th className={`${adminThClass} w-32 text-right sm:w-44`}>Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone">
            {filtered.map((event) => (
              <tr key={event.id} className="hover:bg-clay-light/50 transition-colors">
                <td className={adminTdClass}>
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-10 rounded-lg bg-sage-light overflow-hidden shrink-0 max-sm:hidden">
                      {event.image ? (
                        <MediaImage
                          src={resolveMediaUrl(event.image)}
                          alt=""
                          className="size-full object-cover"
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold wrap-anywhere lg:wrap-break-word">{event.title}</p>
                      {event.tags && event.tags.length > 0 ? (
                        <p className="text-moss max-lg:hidden">{event.tags.join(', ')}</p>
                      ) : null}
                      <p className="text-moss tabular-nums lg:hidden">{event.date}</p>
                      <div className="mt-1 lg:hidden">
                        <StatusBadge status={event.status} />
                      </div>
                    </div>
                  </div>
                </td>
                <td className={`${adminTdClass} max-lg:hidden`}>
                  <p className="tabular-nums whitespace-nowrap">{event.date}</p>
                  <p className="text-moss">{event.time}</p>
                </td>
                <td className={`${adminTdClass} max-xl:hidden`}>{event.location}</td>
                <td className={`${adminTdClass} max-lg:hidden`}>
                  <StatusBadge status={event.status} />
                </td>
                <td className={`${adminTdClass} w-32 px-2! sm:w-44 sm:px-6!`}>
                  <AdminRowActions
                    name={event.title}
                    editHref={`/admin/events/${event.id}/edit`}
                    deleteAction={`/api/events/${event.id}/delete`}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="px-6 py-14 text-center text-sm">
          <p className="mb-3 text-moss">
            {events.length === 0 ?
              'No events yet. Add one and it appears on the public Events page.' :
              'No events match these filters.'}
          </p>
          {events.length === 0 ? (
            <Link href="/admin/events/new" className={adminTextLinkClass}>
              Add your first event
            </Link>
          ) : (
            <button
              type="button"
              onClick={clearFilters}
              className={`${adminTextLinkClass} cursor-pointer`}
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      <p
        role="status"
        className="px-4 sm:px-6 py-3 border-t border-stone text-sm text-moss tabular-nums"
      >
        Showing {filtered.length} of {events.length} events
      </p>
    </div>
  );
}
