"use client";

import { useEffect } from "react";

interface MusicProps {
  audioRef: React.MutableRefObject<HTMLAudioElement | null>;
  src: string;
}

const Music: React.FC<MusicProps> = ({ audioRef, src }) => {
  useEffect(() => {
    if (audioRef.current) {
      const audio = audioRef.current;

      // 🔁 har safar src o‘zgarsa, eski musiqani to‘xtatamiz va yangisini yoqamiz
      if (audio.src !== location.origin + src) {
        audio.pause();
        audio.src = src;
        audio.currentTime = 0;
        audio.play().catch(() => {});
      }
    }

    // foydalanuvchi click qilmaguncha autoplay bloklanmasin
    const start = () => {
      audioRef.current?.play().catch(() => {});
      window.removeEventListener("click", start);
    };
    window.addEventListener("click", start);

    return () => {
      window.removeEventListener("click", start);
    };
  }, [src]);

  return null;
};

export default Music;
