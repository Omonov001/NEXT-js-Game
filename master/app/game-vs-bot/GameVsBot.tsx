"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { log } from "console";

function GameVsBot() {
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
  const [blue_player_number, set_blue_player_number] = useState(1);
  const bckph = useRef<HTMLHRElement | null>(null);
  const bueph = useRef<HTMLHRElement | null>(null);

  const black_player_heart_one = () => {
    set_black_player_heart((prev) => prev - 1);
  };
  const blue_player_heart_one = () => {
    set_blue_player_heart((prev) => prev - 1);
  };

  if (black_player_heart == 0) {
    if (
      BlackplayerW.current &&
      bckph.current &&
      bueph.current &&
      black_player.current
    ) {
      BlueplayerW.current!.style.display = "flex";
      bckph.current!.style.display = "none";
      bueph.current!.style.display = "none";
      black_player.current!.style.display = "none";
    }
  }
  if (blue_player_heart == 0) {
    if (
      BlueplayerW.current &&
      bckph.current &&
      bueph.current &&
      blue_player.current
    ) {
      BlackplayerW.current!.style.display = "flex";
      bckph.current!.style.display = "none";
      bueph.current!.style.display = "none";
      blue_player.current!.style.display = "none";
    }
  }

  const bckx = useRef(1);
  const bcky = useRef(1);
  const Pck = 10;

  const buex = useRef(1);
  const buey = useRef(1);
  const Pue = 10;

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
        bcky.current -= Pck;
        black_player.current!.style.marginTop = bcky.current + "px";
        black_player.current!.style.transform = "rotate(-90deg)";
      }
      if (keys["s"]) {
        bcky.current += Pck;
        black_player.current!.style.marginTop = bcky.current + "px";
        black_player.current!.style.transform = "rotate(90deg)";
      }
      if (keys["a"]) {
        bckx.current -= Pck;
        black_player.current!.style.marginLeft = bckx.current + "px";
        black_player.current!.style.transform = "rotate(-180deg)";
      }
      if (keys["d"]) {
        bckx.current += Pck;
        black_player.current!.style.marginLeft = bckx.current + "px";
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

      requestAnimationFrame(movePlayers);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    requestAnimationFrame(movePlayers);

    if (!blue_player.current) return;

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [blue_player]);

  useEffect(() => {
    const interval = setInterval(() => {
      const random = [1, 2, 3, 4];
      const newSon = random[Math.floor(Math.random() * random.length)];
      set_blue_player_number(newSon);
    }, 1000);

    const zarba = setInterval(() => {
      shoots();
    }, 20);

    return () => {
      clearInterval(interval);
      clearInterval(zarba);
    };
  }, []);

  function top() {
    buey.current -= Pue;
    blue_player.current!.style.marginTop = buey.current + "px";
    blue_player.current!.style.transform = "rotate(-90deg)";
  }
  function bottom() {
    buey.current += Pue;
    blue_player.current!.style.marginTop = buey.current + "px";
    blue_player.current!.style.transform = "rotate(90deg)";
  }
  function left() {
    buex.current -= Pue;
    blue_player.current!.style.marginLeft = buex.current + "px";
    blue_player.current!.style.transform = "rotate(-180deg)";
  }
  function right() {
    buex.current += Pue;
    blue_player.current!.style.marginLeft = buex.current + "px";
    blue_player.current!.style.transform = "rotate(0deg)";
  }
  function shoots() {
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
  useEffect(() => {
    if (!blue_player.current) return;

    const moveInterval = setInterval(() => {
      if (blue_player_number === 1) top();
      else if (blue_player_number === 2) bottom();
      else if (blue_player_number === 3) left();
      else if (blue_player_number === 4) right();
    }, 100);

    return () => clearInterval(moveInterval);
  }, [blue_player_number]);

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
          Bot <br /> Winner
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

export default GameVsBot;
