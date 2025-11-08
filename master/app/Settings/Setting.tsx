"use client";

import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";
import { MusicContext } from "../layout";

const Setting = () => {
  const { setMusicSrc } = useContext(MusicContext);

  return (
    <div className="con">
      <Image
        className="Sbackgrounnd"
        src="/image.png"
        alt="Error"
        width={1000}
        height={1000}
      />

      <Link href={"/"}>
        <button className="btn-1">Back</button>
      </Link>

      <button className="btn-1" onClick={() => setMusicSrc("/Background_music.mp3")}>
        Music 1
      </button>

      <button className="btn-2" onClick={() => setMusicSrc("/Background_music_2.mp3")}>
        Music 2
      </button>
    </div>
  );
};

export default Setting;
