"use client";



import Image from 'next/image'
import Link from 'next/link'
import React, { useContext, useEffect } from 'react'
import { MusicContext } from '../layout';

function Horror_game_menu() {

    const { setMusicSrc } = useContext(MusicContext);


    useEffect(() => {
        setMusicSrc("/Horror-music-1.mp3");
    }, []);

    return (
        <div>
            <div className="der">
                <Image
                    className="MenuImage"
                    src={"/Horror_bg.png"}
                    alt=""
                    width={100000000}
                    height={100000000}
                />
                <div className="Menu">
                    <br />
                    <br />
                    <Link href={"/horror-game-l1"}>
                        <button className="btn_3">PLAY</button>
                    </Link>
                    <div className="setg">
                        <Link href={"/Settings"}>
                            <button className="Sbtn btn_3 ">Settings</button>
                        </Link>
                    </div>
                    <br />
                    <br />
                    <br />
                    <Link href={""}>
                        <button className="btn_3">Load</button>
                    </Link>
                    <button className="Pm btn_3">PLAY/music</button>
                </div>
            </div>
        </div>
    )
}

export default Horror_game_menu
