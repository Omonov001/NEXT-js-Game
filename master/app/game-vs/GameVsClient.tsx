"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

function GameVsClient() {
  const black_player = useRef<HTMLDivElement | null>(null);
  const black_player_img = useRef<HTMLImageElement | null>(null);
  const blue_player = useRef<HTMLDivElement | null>(null);
  const blue_player_img = useRef<HTMLImageElement | null>(null);
  const black_player_knife = useRef<HTMLImageElement | null>(null);
  const blue_player_knife = useRef<HTMLImageElement | null>(null);
  const BlackplayerW = useRef<HTMLDivElement | null>(null);
  const BlueplayerW = useRef<HTMLDivElement | null>(null);
  const [black_player_heart, set_black_player_heart] = useState(100);
  const [blue_player_heart, set_blue_player_heart] = useState(100);
  const bckph = useRef<HTMLHRElement | null>(null);
  const bueph = useRef<HTMLHRElement | null>(null);

  const black_player_heart_one = () => {
    set_black_player_heart((prev) => prev - 1);
  };
  const blue_player_heart_one = () => {
    set_blue_player_heart((prev) => prev - 1);
  };

  if (black_player_heart == 0 || black_player_heart < 0) {
    if (BlackplayerW.current && bckph.current && bueph.current && black_player.current) {
      BlueplayerW.current!.style.display = "flex";
      bckph.current!.style.display = "none";
      bueph.current!.style.display = "none";
      black_player.current!.style.display = "none"
      setTimeout(() => {
        set_black_player_heart(0)
      }, 100)
    }
  }
  if (blue_player_heart == 0 || blue_player_heart < 0) {
    if (BlueplayerW.current && bckph.current && bueph.current && blue_player.current) {
      BlackplayerW.current!.style.display = "flex";
      bckph.current!.style.display = "none";
      bueph.current!.style.display = "none";
      blue_player.current!.style.display = "none";
      setTimeout(() => {
        set_blue_player_heart(0)
      }, 100)
    }
  }

  let bckx = 1;
  let bcky = 1;
  let Pck = 10;

  let buex = 1;
  let buey = 1;
  let Pue = 10;

  useEffect(() => {
    const keys: Record<string, boolean> = {};

    const handleKeyDown = (e: KeyboardEvent) => {
      keys[e.key] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys[e.key] = false;
    };

    const movePlayers = () => {
      // --- Black Player ---
      if (keys["w"]) {
        bcky -= Pck;
        black_player.current!.style.marginTop = bcky + "px";
        black_player.current!.style.transform = "rotate(-90deg)";
      }
      if (keys["s"]) {
        bcky += Pck;
        black_player.current!.style.marginTop = bcky + "px";
        black_player.current!.style.transform = "rotate(90deg)";
      }
      if (keys["a"]) {
        bckx -= Pck;
        black_player.current!.style.marginLeft = bckx + "px";
        black_player.current!.style.transform = "rotate(-180deg)";
      }
      if (keys["d"]) {
        bckx += Pck;
        black_player.current!.style.marginLeft = bckx + "px";
        black_player.current!.style.transform = "rotate(0deg)";
      }
      if (keys["e"]) {
        const Knife = black_player_knife.current!;
        const Player2 = blue_player.current!;
        const Player = black_player.current!;

        let KnifeReact = Knife.getBoundingClientRect();
        let bluePlayer = Player2.getBoundingClientRect();

        const collide =
          KnifeReact.left < bluePlayer.right &&
          KnifeReact.right > bluePlayer.left &&
          KnifeReact.top < bluePlayer.bottom &&
          KnifeReact.bottom > bluePlayer.top;

        if (collide) {
          blue_player_heart_one();
        }

        black_player_knife.current!.style.transform = "rotate(60deg)";
        black_player_knife.current!.style.marginTop = "50px";
        black_player_knife.current!.style.marginLeft = "140px";
        setTimeout(() => {
          black_player_knife.current!.style.transform = "rotate(80deg)";
          black_player_knife.current!.style.marginTop = "70px";
          black_player_knife.current!.style.marginLeft = "120px";
        }, 100);
      }

      // --- Blue Player ---
      if (keys["8"]) {
        buey -= Pue;
        blue_player.current!.style.marginTop = buey + "px";
        blue_player.current!.style.transform = "rotate(-90deg)";
      }
      if (keys["5"]) {
        buey += Pue;
        blue_player.current!.style.marginTop = buey + "px";
        blue_player.current!.style.transform = "rotate(90deg)";
      }
      if (keys["4"]) {
        buex -= Pue;
        blue_player.current!.style.marginLeft = buex + "px";
        blue_player.current!.style.transform = "rotate(-180deg)";
      }
      if (keys["6"]) {
        buex += Pue;
        blue_player.current!.style.marginLeft = buex + "px";
        blue_player.current!.style.transform = "rotate(0deg)";
      }
      if (keys["7"]) {
        const Knife2 = blue_player_knife.current!;
        const Player2 = blue_player.current!;
        const Player = black_player.current!;

        let KnifeReact2 = Knife2.getBoundingClientRect();
        let blackPlayer = Player.getBoundingClientRect();

        const collide2 =
          KnifeReact2.left < blackPlayer.right &&
          KnifeReact2.right > blackPlayer.left &&
          KnifeReact2.top < blackPlayer.bottom &&
          KnifeReact2.bottom > blackPlayer.top;

        if (collide2) {
          black_player_heart_one();
        }

        blue_player_knife.current!.style.transform = "rotate(60deg)";
        blue_player_knife.current!.style.marginTop = "50px";
        blue_player_knife.current!.style.marginLeft = "140px";
        setTimeout(() => {
          blue_player_knife.current!.style.transform = "rotate(80deg)";
          blue_player_knife.current!.style.marginTop = "70px";
          blue_player_knife.current!.style.marginLeft = "120px";
        }, 100);
      }

      requestAnimationFrame(movePlayers);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    requestAnimationFrame(movePlayers);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  return (
    <div className="Container-vs">
      <div ref={BlackplayerW} className="BlackplayerW">
        <h1>
          Black Player <br /> Winner
        </h1>
        <Link href={"/"}>
          <button>Back</button>
        </Link>
      </div>
      <div ref={BlueplayerW} className="BlueplayerW">
        <h1>
          Blue Player <br /> Winner
        </h1>
        <Link href={"/"}>
          <button>Back</button>
        </Link>
      </div>
      <h1 ref={bckph} className="black_player_heart">
        {black_player_heart}
      </h1>
      <h1 ref={bueph} className="blue_player_heart">
        {blue_player_heart}
      </h1>
      <div className="main">
        <div ref={black_player} className="black-player">
          <Image
            ref={black_player_img}
            className="img"
            src={"/drawing1.svg"}
            alt="Error"
            width={5}
            height={5}
          />
          <Image
            ref={black_player_knife}
            className="Knife"
            src={"/Knife.svg"}
            alt="Error"
            width={5}
            height={5}
          />
        </div>

        <div ref={blue_player} className="blue-player">
          <Image
            ref={blue_player_img}
            className="img"
            src={"/drawing2.svg"}
            alt="Error"
            width={5}
            height={5}
          />
          <Image
            ref={blue_player_knife}
            className="Knife"
            src={"/Knife.svg"}
            alt="Error"
            width={50}
            height={50}
          />
        </div>
      </div>
      <Image
        className="Background"
        src={"/Background-1.png"}
        alt="Error"
        width={1000}
        height={500}
      />
    </div>
  );
}

export default GameVsClient;
