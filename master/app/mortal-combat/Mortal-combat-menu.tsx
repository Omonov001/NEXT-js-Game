import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function Mortal_combat_menu() {
  return (
 <div className="der">
      <Image
        className="MenuImage"
        src={"/MenuImage.png"}
        alt=""
        width={100000000}
        height={100000000}
      />
      <div className="Menu">
        <Link href={"/game-vs"}>
          <button className="btn_3">PLAYER vs PLAYER</button>
        </Link>
        <Link href={"/game-vs-bot"}>
          <button className="btn_3">PLAYER vs BOT</button>
        </Link>
        <Link href={"/game-vs-tp-bt"}>
          <button className="btn_4">TWO PLAYERS vs TWO BOTS</button>
        </Link>
        <Link href={"/Settings"}>
          <button className="Sbtn btn_3 ">Settings</button>
        </Link>
        <Link href={"/load"}>
        <button className="btn_3">Load</button>
        </Link>
        <button className="Pm btn_3">PLAY/music</button>
      </div>
    </div>
  )
}

export default Mortal_combat_menu
