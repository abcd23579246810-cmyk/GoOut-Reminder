import { useState } from 'react';
import { CAT_MASCOT_URL } from '../data/defaultLocations';
import { Icon } from './Icon';

interface MascotAvatarProps {
  size?: 'sm' | 'md';
}

export function MascotAvatar({ size = 'md' }: MascotAvatarProps) {
  const [failed, setFailed] = useState(false);
  const dims = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';

  return (
    <div
      className={`${dims} rounded-full bg-light-surface-container flex items-center justify-center text-light-primary border border-light-outline-variant overflow-hidden shrink-0`}
    >
      {!failed ? (
        <img
          src={CAT_MASCOT_URL}
          alt="出門提醒小助手貓咪"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <Icon name="pets" className="text-title-lg" filled />
      )}
    </div>
  );
}
