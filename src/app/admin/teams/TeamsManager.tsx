'use client';

import {Plus, Trash2} from 'lucide-react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useState} from 'react';
import AdminAlert from '@/components/admin/AdminAlert';
import AdminField from '@/components/admin/AdminField';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import {
  adminCardClass,
  adminDangerButtonClass,
  adminIconButtonClass,
  adminInputClass,
  adminPrimaryButtonClass,
  adminQuietButtonClass,
  adminSecondaryButtonClass,
  adminSectionClass,
  adminSectionTitleClass,
} from '@/lib/admin-form-styles';
import type {Team} from '@/types';

interface Props {
  teams: Team[];
  countMap: Map<string, number>;
  years: number[];
}

const TEAM_TYPES = [
  {id: 't_patron', label: 'Patron'},
  {id: 't_faculty', label: 'Faculty Advisors'},
  {id: 't_mentors', label: 'Mentors'},
  {id: 't_exec', label: 'Executive Committee'},
];

export default function TeamsManager({teams, countMap, years}: Props) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [newYear, setNewYear] = useState(new Date().getFullYear() + 1);
  const [newTeamId, setNewTeamId] = useState('t_exec');
  const [newTeamName, setNewTeamName] = useState('Executive Committee');
  const [error, setError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleTeamTypeChange = (id: string) => {
    setNewTeamId(id);
    const t = TEAM_TYPES.find((t) => t.id === id);
    setNewTeamName(t?.label || id);
  };

  const handleCreateTeam = async () => {
    const slug = `${newTeamId}_${newYear}`;
    const existing = teams.find((t) => t.id === slug);
    if (existing) {
      setError(`Team "${newTeamName} (${newYear})" already exists`);
      return;
    }
    setCreating(true);
    setError('');
    try {
      const res = await fetch('/api/teams', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({id: slug, name: newTeamName, year: newYear}),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to create');
      }
      setShowForm(false);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create');
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteTeam = async (teamId: string) => {
    const memberTotal = countMap.get(teamId) ?? 0;
    if (memberTotal > 0) {
      setError(
          `Cannot delete: ${memberTotal} member(s) still assigned. Reassign or remove them first.`,
      );
      setConfirmDeleteId(null);
      return;
    }
    setDeletingId(teamId);
    setError('');
    try {
      const res = await fetch(`/api/teams/${teamId}/delete`, {method: 'POST'});
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to delete');
      }
      setConfirmDeleteId(null);
      router.push('/admin/teams?flash=deleted');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete');
      setConfirmDeleteId(null);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <AdminPageHeader
        title="Teams"
        description="Start here each academic year: create Patron, Mentors, and Executive teams before adding members."
        breadcrumbs={[
          {label: 'Dashboard', href: '/admin'},
          {label: 'Teams'},
        ]}
        action={
          showForm ? null : (
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className={adminPrimaryButtonClass}
            >
              <Plus className="size-4" />
              Add team
            </button>
          )
        }
      />

      <div className="space-y-6">
        {error ? (
          <AdminAlert variant="error" message={error} dismissible={false} className="" />
        ) : null}

        {showForm ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCreateTeam();
            }}
            className={adminSectionClass}
          >
            <h2 className={adminSectionTitleClass}>Add team</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <AdminField label="Team type">
                <select
                  autoFocus
                  value={newTeamId}
                  onChange={(e) => handleTeamTypeChange(e.target.value)}
                  className={adminInputClass}
                >
                  {TEAM_TYPES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </AdminField>
              <AdminField label="Year">
                <input
                  type="number"
                  value={newYear}
                  onChange={(e) => setNewYear(Number(e.target.value))}
                  required
                  min={2020}
                  max={2100}
                  className={adminInputClass}
                />
              </AdminField>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="submit" disabled={creating} className={adminPrimaryButtonClass}>
                {creating ? 'Creating…' : 'Create team'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setError('');
                }}
                className={adminSecondaryButtonClass}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : null}

        {years.length === 0 && !showForm ? (
          <p className={`${adminCardClass} px-6 py-14 text-center text-sm text-moss`}>
            No teams yet. Add the first one, then assign members to it.
          </p>
        ) : null}

        {years.map((year) => (
          <section key={year} className={adminCardClass}>
            <h2 className={`${adminSectionTitleClass} px-4 sm:px-6 py-4 border-b border-stone`}>
              {year} teams
            </h2>
            <ul className="divide-y divide-stone">
              {teams.filter((t) => t.year === year).map((team) => {
                const total = countMap.get(team.id) ?? 0;
                return (
                  <li
                    key={team.id}
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 sm:px-6 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-forest">{team.name}</p>
                      <p className="text-sm text-moss tabular-nums">
                        {total} {total === 1 ? 'member' : 'members'}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      {confirmDeleteId === team.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleDeleteTeam(team.id)}
                            disabled={deletingId !== null}
                            className={adminDangerButtonClass}
                            aria-label={`Delete ${team.name} ${year} permanently`}
                          >
                            Delete
                          </button>
                          <button
                            type="button"
                            autoFocus
                            onClick={() => setConfirmDeleteId(null)}
                            className={adminQuietButtonClass}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <Link
                            href={`/admin/members?team=${team.id}&year=${team.year}`}
                            className={adminQuietButtonClass}
                            aria-label={`View members of ${team.name} ${year}`}
                          >
                            View members
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              setError('');
                              setConfirmDeleteId(team.id);
                            }}
                            disabled={deletingId !== null}
                            className={`${adminIconButtonClass} hover:text-terracotta`}
                            aria-label={`Delete ${team.name} ${year}`}
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
