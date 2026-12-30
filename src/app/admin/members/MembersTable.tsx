'use client';

import Link from 'next/link';
import {useState} from 'react';
import AdminRowActions from '@/components/admin/AdminRowActions';
import AdminTableToolbar, {AdminFilterSelect} from '@/components/admin/AdminTableToolbar';
import MemberAvatar from '@/components/admin/MemberAvatar';
import {
  adminBadgeClass,
  adminTdClass,
  adminTextLinkClass,
  adminThClass,
} from '@/lib/admin-form-styles';
import type {Member, Team} from '@/types';

interface Props {
  members: Member[];
  teams: Team[];
  teamMap: Map<string, string>;
  years: number[];
  initialTeam?: string | null;
  initialYear?: number | null;
}

export default function MembersTable({
  members,
  teams,
  teamMap,
  years,
  initialTeam,
  initialYear,
}: Props) {
  const [search, setSearch] = useState('');
  const [yearFilter, setYearFilter] = useState<number | null>(
      initialYear ?? (years.length > 0 ? years[0] : new Date().getFullYear()),
  );
  const [teamFilter, setTeamFilter] = useState<string | null>(
      initialTeam ?? null,
  );

  const filtered = members.filter((m) => {
    if (yearFilter && m.memberYear !== yearFilter) return false;
    if (teamFilter && m.teamId !== teamFilter) return false;
    if (search) {
      const s = search.toLowerCase();
      return (
        m.name.toLowerCase().includes(s) ||
        m.email.toLowerCase().includes(s) ||
        (m.department?.toLowerCase().includes(s) ?? false)
      );
    }
    return true;
  });

  const clearFilters = () => {
    setSearch('');
    setYearFilter(null);
    setTeamFilter(null);
  };

  return (
    <div>
      <AdminTableToolbar
        searchLabel="Search members"
        placeholder="Name, email, or department"
        search={search}
        onSearch={setSearch}
      >
        <AdminFilterSelect
          label="Filter by year"
          value={yearFilter}
          onChange={(value) => {
            setYearFilter(value ? Number(value) : null);
            setTeamFilter(null);
          }}
        >
          <option value="">All years</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </AdminFilterSelect>
        <AdminFilterSelect
          label="Filter by team"
          value={teamFilter}
          onChange={(value) => setTeamFilter(value || null)}
        >
          <option value="">All teams</option>
          {teams
              .filter((t) => !yearFilter || t.year === yearFilter)
              .map((t) => (
                <option key={t.id} value={t.id}>
                  {yearFilter ? t.name : `${t.name} (${t.year})`}
                </option>
              ))}
        </AdminFilterSelect>
      </AdminTableToolbar>

      {filtered.length > 0 ? (
        <table className="w-full border-collapse">
          <thead className="max-lg:sr-only">
            <tr className="border-b border-stone">
              <th className={adminThClass}>Member</th>
              <th className={`${adminThClass} max-lg:hidden`}>Team</th>
              <th className={`${adminThClass} max-xl:hidden`}>Role type</th>
              <th className={`${adminThClass} max-lg:hidden`}>Year</th>
              <th className={`${adminThClass} max-xl:hidden`}>College year</th>
              <th className={`${adminThClass} w-32 text-right sm:w-44`}>Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone">
            {filtered.map((member) => {
              const teamName = teamMap.get(member.teamId) || member.teamId;
              return (
                <tr key={member.id} className="hover:bg-clay-light/50 transition-colors">
                  <td className={adminTdClass}>
                    <div className="flex items-center gap-3">
                      <MemberAvatar member={member} />
                      <div className="min-w-0">
                        <p className="font-semibold wrap-anywhere lg:wrap-break-word">{member.name}</p>
                        <p className="text-moss wrap-anywhere lg:wrap-break-word max-lg:hidden">{member.email}</p>
                        <p className="text-moss lg:hidden">
                          {teamName}, {member.memberYear}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className={`${adminTdClass} max-lg:hidden`}>{teamName}</td>
                  <td className={`${adminTdClass} max-xl:hidden`}>
                    <span className={adminBadgeClass}>{member.type}</span>
                  </td>
                  <td className={`${adminTdClass} max-lg:hidden tabular-nums`}>
                    {member.memberYear}
                  </td>
                  <td className={`${adminTdClass} max-xl:hidden text-moss`}>
                    {member.collegeYear ? `Year ${member.collegeYear}` : '–'}
                  </td>
                  <td className={`${adminTdClass} w-32 px-2! sm:w-44 sm:px-6!`}>
                    <AdminRowActions
                      name={member.name}
                      editHref={`/admin/members/${member.id}/edit`}
                      deleteAction={`/api/members/${member.id}/delete`}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : (
        <div className="px-6 py-14 text-center text-sm">
          <p className="mb-3 text-moss">
            {members.length === 0 ?
              'No members yet. Create teams for the year, then add your first member.' :
              'No members match these filters.'}
          </p>
          {members.length === 0 ? (
            <Link href="/admin/teams" className={adminTextLinkClass}>
              Go to teams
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
        Showing {filtered.length} of {members.length} members
      </p>
    </div>
  );
}
