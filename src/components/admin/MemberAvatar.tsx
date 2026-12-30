import MediaImage from '@/components/MediaImage';
import {getMemberThumbnailUrl} from '@/lib/media';
import type {Member} from '@/types';

/** Decorative: always shown next to the member's name. */
export default function MemberAvatar({member}: { member: Member }) {
  const thumbUrl = getMemberThumbnailUrl(member);
  return (
    <span
      aria-hidden="true"
      className="size-10 shrink-0 rounded-xl overflow-hidden bg-sage-light text-forest flex items-center justify-center text-sm font-semibold"
    >
      {thumbUrl ? (
        <MediaImage src={thumbUrl} alt="" className="size-full object-cover" />
      ) : (
        member.name.charAt(0)
      )}
    </span>
  );
}
