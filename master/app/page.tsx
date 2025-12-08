"use client";

import Image from "next/image";
import Link from "next/link";

function page() {
  return (
    <>
      <div className="s_s">
        <Link href={"/Settings"} >
          <button className="btn-3">Settings</button>
        </ Link>
      </div>
      <div className="Menu-1">
        <Image className="imgc" src={"/Game.png"} alt="Error" width={1000} height={1000} />
        <Link href={"/mortal-combat"}>
          <button className="btn">MORTAL COMBAT</button>
        </Link>
        <Link href={"/horror-game"}>
          <button className="btn">Horror Game</button>
        </Link>
      </div>

    </>
  );
}

export default page;
