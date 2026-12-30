'use client';

import {Upload} from 'lucide-react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useRef, useState} from 'react';
import AdminAlert from '@/components/admin/AdminAlert';
import AdminField from '@/components/admin/AdminField';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import AdminSaveBar from '@/components/admin/AdminSaveBar';
import AdminUploadProgress, {
  MEMBER_UPLOAD_STEPS,
  type UploadProgressStepId,
} from '@/components/admin/AdminUploadProgress';
import {
  adminFileButtonClass,
  adminInputClass,
  adminSecondaryButtonClass,
  adminSectionClass,
  adminSectionTitleClass,
} from '@/lib/admin-form-styles';
import {uploadAdminMedia} from '@/lib/admin-media-upload';
import {useLocalImagePreview} from '@/lib/use-local-image-preview';
import type {Member, Team} from '@/types';

const MAX_UPLOAD_BYTES = 12 * 1024 * 1024;

interface Props {
  teams: Team[];
  member?: Member;
}

export default function MemberForm({teams, member}: Props) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadStep, setUploadStep] = useState<UploadProgressStepId | null>(
      null,
  );
  const [uploadFileName, setUploadFileName] = useState('');
  const {localPreview, setFromFile, revoke: revokePreview} = useLocalImagePreview();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [uploadError, setUploadError] = useState('');

  const [name, setName] = useState(member?.name || '');
  const [type, setType] = useState(member?.type || 'Executive');
  const [title, setTitle] = useState(member?.title || '');
  const [department, setDepartment] = useState(member?.department || '');
  const [email, setEmail] = useState(member?.email || '');
  const [photo, setPhoto] = useState(member?.photo || '');
  const [photoThumb, setPhotoThumb] = useState(member?.photoThumb || '');
  const [photoVersion, setPhotoVersion] = useState(member?.photoVersion ?? 0);
  const [memberYear, setMemberYear] = useState(
      // `teams` is sorted by year, so new members default to the latest year that has teams.
      member?.memberYear ?? teams.at(-1)?.year ?? new Date().getFullYear(),
  );
  const [teamId, setTeamId] = useState(member?.teamId || '');
  const [collegeYear, setCollegeYear] = useState(member?.collegeYear || 1);
  const [github, setGithub] = useState(member?.socials?.github || '');
  const [linkedin, setLinkedin] = useState(member?.socials?.linkedin || '');
  const [instagram, setInstagram] = useState(member?.socials?.instagram || '');
  const [facebook, setFacebook] = useState(member?.socials?.facebook || '');
  const [twitter, setTwitter] = useState(member?.socials?.twitter || '');
  const [website, setWebsite] = useState(member?.socials?.website || '');

  const filteredTeams = teams.filter((t) => t.year === memberYear);

  const handleYearChange = (year: number) => {
    setMemberYear(year);
    const validTeams = teams.filter((t) => t.year === year);
    if (!validTeams.some((t) => t.id === teamId)) {
      setTeamId('');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please choose a JPG, PNG, or WebP image.');
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError('Image must be 12 MB or smaller.');
      return;
    }

    setUploadError('');
    setFromFile(file);
    setUploadFileName(file.name);
    setUploadStep('selected');
    setUploading(true);

    await new Promise((r) => requestAnimationFrame(() => r(undefined)));

    try {
      setUploadStep('compress');
      const {compressImageToAvif, generateThumbnail} = await import(
          '@/utils/imageCompressor'
      );

      const [
        {blob: mainBlob, fileName: mainName},
        {blob: thumbBlob, fileName: thumbName},
      ] = await Promise.all([
        compressImageToAvif(file, {maxWidth: 500, quality: 75}),
        generateThumbnail(file, {size: 64, quality: 60}),
      ]);

      setUploadStep('upload');
      const [{url: mainUrl}, {url: thumbUrl}] = await Promise.all([
        uploadAdminMedia(mainBlob, mainName, 'members'),
        uploadAdminMedia(thumbBlob, thumbName, 'members'),
      ]);

      setPhoto(mainUrl);
      setPhotoThumb(thumbUrl);
      setPhotoVersion((v) => v + 1);
      revokePreview();
      setUploadStep('done');
    } catch (err) {
      setUploadError(
          err instanceof Error ? err.message : 'Failed to compress or upload photo',
      );
      setUploadStep(null);
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const clearPhoto = () => {
    setPhoto('');
    setPhotoThumb('');
    setUploadError('');
    setUploadStep(null);
    setUploadFileName('');
    revokePreview();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const photoPreview = localPreview || photo;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (photo && !photoThumb) {
      setError(
          'Upload the photo again so a small list thumbnail can be generated.',
      );
      return;
    }

    setSaving(true);

    const cleanSocials: Record<string, string> = {};
    if (github) cleanSocials.github = github;
    if (linkedin) cleanSocials.linkedin = linkedin;
    if (instagram) cleanSocials.instagram = instagram;
    if (facebook) cleanSocials.facebook = facebook;
    if (twitter) cleanSocials.twitter = twitter;
    if (website) cleanSocials.website = website;

    const payload = {
      name,
      type,
      title: title || null,
      department: department || null,
      email,
      photo: photo || null,
      photoThumb: photoThumb || null,
      photoVersion,
      memberYear,
      teamId,
      collegeYear,
      socials: Object.keys(cleanSocials).length > 0 ? cleanSocials : null,
    };

    try {
      const url = member ? `/api/members/${member.id}` : '/api/members';
      const method = member ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to save');
      }
      router.push(
        member ? '/admin/members?flash=saved' : '/admin/members?flash=created',
      );
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <AdminPageHeader
        title={member ? 'Edit member' : 'Add member'}
        description={
          member ?
            'Update profile, team, and photo. Changes appear on the public team page.' :
            'Add a member to a team for the selected academic year.'
        }
        breadcrumbs={[
          {label: 'Dashboard', href: '/admin'},
          {label: 'Members', href: '/admin/members'},
          {label: member ? 'Edit' : 'New'},
        ]}
      />

      {filteredTeams.length === 0 ? (
        <AdminAlert
          variant="info"
          title="Create teams first"
          message={
            <>
              No teams exist for {memberYear}.{' '}
              <Link href="/admin/teams" className="font-semibold underline underline-offset-4">
                Add teams for this year
              </Link>{' '}
              or change the member year below.
            </>
          }
          dismissible={false}
        />
      ) : null}

      <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
        <section className={adminSectionClass}>
          <h2 className={adminSectionTitleClass}>Basic information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AdminField className="md:col-span-2" label="Full name *">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className={adminInputClass}
              />
            </AdminField>
            <AdminField label="Email *">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={adminInputClass}
              />
            </AdminField>
            <AdminField label="Type">
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className={adminInputClass}
              >
                <option value="Executive">Executive</option>
                <option value="Patron">Patron</option>
                <option value="Faculty Advisor">Faculty Advisor</option>
                <option value="Mentor">Mentor</option>
              </select>
            </AdminField>
            <AdminField label="Title">
              <input
                type="text"
                value={title}
                placeholder="e.g. President"
                onChange={(e) => setTitle(e.target.value)}
                className={adminInputClass}
              />
            </AdminField>
            <AdminField label="Department">
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className={adminInputClass}
              />
            </AdminField>
          </div>
        </section>

        <section className={adminSectionClass}>
          <h2 className={adminSectionTitleClass}>Membership details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AdminField label="Team *">
              <select
                value={teamId}
                onChange={(e) => setTeamId(e.target.value)}
                required
                className={adminInputClass}
              >
                <option value="">Select team</option>
                {filteredTeams.map((team) => (
                  <option key={team.id} value={team.id}>
                    {team.name}
                  </option>
                ))}
              </select>
            </AdminField>
            <AdminField label="Member year *">
              <input
                type="number"
                value={memberYear}
                onChange={(e) => handleYearChange(Number(e.target.value))}
                required
                className={adminInputClass}
              />
            </AdminField>
            <AdminField label="College year">
              <select
                value={collegeYear}
                onChange={(e) => setCollegeYear(Number(e.target.value))}
                className={adminInputClass}
              >
                {[1, 2, 3, 4].map((y) => (
                  <option key={y} value={y}>
                    Year {y}
                  </option>
                ))}
              </select>
            </AdminField>
          </div>
        </section>

        <section className={adminSectionClass}>
          <h2 className={adminSectionTitleClass}>Photo</h2>

          {uploadError ? (
            <AdminAlert
              dismissible={false}
              variant="error"
              title="Photo not uploaded"
              message={uploadError}
              className=""
            />
          ) : null}

          <div className="flex flex-col sm:flex-row gap-5">
            <div className="relative w-28 h-36 rounded-xl bg-clay-light overflow-hidden shrink-0 border border-stone">
              {photoPreview ? (
                <img
                  src={photoPreview}
                  alt="Profile preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-moss">
                  <Upload className="w-6 h-6" />
                </div>
              )}
              {uploading && localPreview ? (
                <div className="absolute inset-0 bg-black/20" />
              ) : null}
            </div>
            <div className="flex-1 flex flex-col gap-3 min-w-0">
              <AdminUploadProgress
                activeStep={uploadStep}
                fileName={uploadFileName}
                steps={MEMBER_UPLOAD_STEPS}
              />
              <div className="flex flex-wrap gap-2">
                <label className={adminFileButtonClass}>
                  <Upload className="w-4 h-4" />
                  {uploading ? 'Processing…' : photo ? 'Replace photo' : 'Upload photo'}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/*"
                    onChange={handleImageUpload}
                    disabled={uploading || saving}
                    className="sr-only"
                  />
                </label>
                {photoPreview ? (
                  <button
                    type="button"
                    onClick={clearPhoto}
                    disabled={uploading || saving}
                    className={adminSecondaryButtonClass}
                  >
                    Remove
                  </button>
                ) : null}
              </div>
              <p className="text-sm text-moss">
                Portrait, about 400×500 px. Max 12 MB.
              </p>
            </div>
          </div>
        </section>

        <section className={adminSectionClass}>
          <h2 className={adminSectionTitleClass}>Social links</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AdminField label="GitHub URL">
              <input
                type="url"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                placeholder="https://github.com/…"
                className={adminInputClass}
              />
            </AdminField>
            <AdminField label="LinkedIn URL">
              <input
                type="url"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                placeholder="https://linkedin.com/in/…"
                className={adminInputClass}
              />
            </AdminField>
            <AdminField label="Instagram URL">
              <input
                type="url"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                placeholder="https://instagram.com/…"
                className={adminInputClass}
              />
            </AdminField>
            <AdminField label="Facebook URL">
              <input
                type="url"
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
                placeholder="https://facebook.com/…"
                className={adminInputClass}
              />
            </AdminField>
            <AdminField label="Twitter / X URL">
              <input
                type="url"
                value={twitter}
                onChange={(e) => setTwitter(e.target.value)}
                placeholder="https://x.com/…"
                className={adminInputClass}
              />
            </AdminField>
            <AdminField label="Personal website URL">
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://…"
                className={adminInputClass}
              />
            </AdminField>
          </div>
        </section>

        <AdminSaveBar
          label={member ? 'Save changes' : 'Add member'}
          saving={saving}
          uploading={uploading}
          error={error}
          cancelHref="/admin/members"
        />
      </form>
    </div>
  );
}
