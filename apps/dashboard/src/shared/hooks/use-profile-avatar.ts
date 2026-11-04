import { useEffect, useState } from 'react';
import { resolveAvatarImage } from '../services/avatar-library';
export function useProfileAvatar(source?: string | null) {
  const [image, setImage] = useState<{ source: typeof source; value?: string }>();
  useEffect(() => {
    let active = true;
    void resolveAvatarImage(source)
      .then((value) => {
        if (active) setImage({ source, value });
      })
      .catch(() => {
        if (active) setImage({ source });
      });
    return () => {
      active = false;
    };
  }, [source]);
  return image?.source === source ? image?.value : undefined;
}
