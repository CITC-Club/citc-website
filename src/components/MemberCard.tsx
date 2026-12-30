'use client';

import {memo, useEffect, useRef, useState} from 'react';
import {User} from 'lucide-react';
import {motion} from 'framer-motion';
import {getMemberPhotoUrl} from '@/lib/media';
import type {Member} from '@/types';

interface MemberCardProps {
  member: Member;
  priority?: boolean;
  onSelect: () => void;
}

const cardItemVariants = {
  hidden: {y: 12, opacity: 0},
  visible: {
    y: 0,
    opacity: 1,
    transition: {duration: 0.3, ease: 'easeOut' as const},
  },
};

const MemberCard: React.FC<MemberCardProps> = ({
  member,
  priority = false,
  onSelect,
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [imageState, setImageState] = useState<'loading' | 'ready' | 'error'>(
      'loading',
  );

  const photoUrl = getMemberPhotoUrl(member);

  useEffect(() => {
    setImageState(photoUrl ? 'loading' : 'error');
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setImageState('ready');
    }
  }, [photoUrl]);

  const showPhoto = photoUrl && imageState !== 'error';

  return (
    <motion.button
      type="button"
      id={`member-${member.id}`}
      variants={cardItemVariants}
      onClick={onSelect}
      className="group relative w-full text-left overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 scroll-mt-32 cursor-pointer"
      aria-label={`View profile for ${member.name}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-slate-200 dark:bg-slate-700">
        {showPhoto ? (
          <>
            {imageState === 'loading' && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-100 dark:bg-slate-800 z-10">
                <div className="w-12 h-12 border-4 border-citc-blue/30 border-t-citc-blue rounded-full animate-spin" />
              </div>
            )}
            <img
              ref={imgRef}
              src={photoUrl}
              alt={member.name}
              onLoad={() => setImageState('ready')}
              onError={() => setImageState('error')}
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : 'auto'}
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-300 to-slate-400 dark:from-slate-700 dark:to-slate-800">
            <User className="w-24 h-24 text-slate-400 dark:text-slate-500" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent pointer-events-none" />

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white pointer-events-none z-10">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
            {member.name}
          </h3>
          <p className="text-sm md:text-base text-citc-blue-muted font-medium">
            {member.title ||
              (member.department ?
                member.department :
                `${member.collegeYear ? `Year ${member.collegeYear}` : ''} ${member.type}`.trim())}
          </p>
        </div>
      </div>
    </motion.button>
  );
};

export default memo(MemberCard);
