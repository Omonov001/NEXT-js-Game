"use client";

import { createContext, useState, useRef, useEffect } from "react";
import Music from "@/components/Music";
import "./globals.css"

export const MusicContext = createContext<any>(null);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [musicSrc, setMusicSrc] = useState("/Background_music.mp3");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // faqat bitta audio yaratiladi
  useEffect(() => {
    if (!audioRef.current) {
      const audio = new Audio(musicSrc);
      audio.loop = true;
      audio.volume = 0.1;
      audioRef.current = audio;
    }
  }, []);

  return (
    <html lang="en">
      <body>
        {/* 🎵 Context avval joylashadi */}
        <MusicContext.Provider value={{ setMusicSrc }}>
          {/* Music componentni body oxiriga yashirincha joylaymiz */}
          <div style={{ display: "none" }}>
            <Music audioRef={audioRef} src={musicSrc} />
          </div>

          {/* Sahifa kontenti */}
          {children}
        </MusicContext.Provider>
      </body>
    </html>
  );
}
