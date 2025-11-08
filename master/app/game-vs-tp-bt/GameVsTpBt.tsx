"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

function GameVsTpBt() {
  const black_player = useRef<HTMLDivElement | null>(null);
  const black_player_img = useRef<HTMLImageElement | null>(null);
  const blue_player = useRef<HTMLDivElement | null>(null);
  const blue_player_img = useRef<HTMLImageElement | null>(null);
  const black_player_knife = useRef<HTMLImageElement | null>(null);
  const blue_player_knife = useRef<HTMLImageElement | null>(null);

  const green_bot = useRef<HTMLDivElement | null>(null);
  const green_bot_img = useRef<HTMLImageElement | null>(null);
  const red_bot = useRef<HTMLDivElement | null>(null);
  const red_bot_img = useRef<HTMLImageElement | null>(null);
  const green_bot_knife = useRef<HTMLImageElement | null>(null);
  const red_bot_knife = useRef<HTMLImageElement | null>(null);

  const [green_bot_heart, set_green_bot_heart] = useState(100);
  const [red_bot_heart, set_red_bot_heart] = useState(100);

  const gboth = useRef<HTMLHRElement | null>(null);
  const rboth = useRef<HTMLHRElement | null>(null);

  const [Bot1_move, set_Bot1_move] = useState(2);
  const [Bot2_move, set_Bot2_move] = useState(1);

  const BlackplayerW = useRef<HTMLDivElement | null>(null);
  const BlueplayerW = useRef<HTMLDivElement | null>(null);
  const [black_player_heart, set_black_player_heart] = useState(100);
  const [blue_player_heart, set_blue_player_heart] = useState(100);
  const bckph = useRef<HTMLHRElement | null>(null);
  const bueph = useRef<HTMLHRElement | null>(null);

  const black_player_heart_one = () => {
    set_black_player_heart((prev) => prev - 1);
  };

  if (black_player_heart == 0 || black_player_heart < 0) {
    black_player.current!.style.display = "none";
    setTimeout(() => {
      set_black_player_heart(0);
    }, 500);
  }

  const blue_player_heart_one = () => {
    set_blue_player_heart((prev) => prev - 1);
  };

  if (blue_player_heart == 0 || blue_player_heart < 0) {
    blue_player.current!.style.display = "none";

    setTimeout(() => {
      set_blue_player_heart(0);
    }, 500);
  }
  const green_bot_heart_one = () => {
    set_green_bot_heart((prev) => prev - 1);
  };

  if (green_bot_heart == 0 || green_bot_heart < 0) {
    green_bot.current!.style.display = "none";

    setTimeout(() => {
      set_green_bot_heart(0);
    }, 500);
  }
  const red_bot_heart_one = () => {
    set_red_bot_heart((prev) => prev - 1);
  };

  if (red_bot_heart == 0 || red_bot_heart < 0) {
    red_bot.current!.style.display = "none";

    setTimeout(() => {
      set_red_bot_heart(0);
    }, 500);
  }

  if (green_bot_heart == 0 && red_bot_heart == 0) {
    BlackplayerW.current!.style.display = "flex";
  }

  if (black_player_heart == 0 && blue_player_heart == 0) {
    BlueplayerW.current!.style.display = "flex";
  }

  let bckx = 1;
  let bcky = 1;
  let Pck = 10;

  let buex = 1;
  let buey = 1;
  let Pue = 10;

  const gbx = useRef(1);
  const gby = useRef(1);
  const rbx = useRef(1);
  const rby = useRef(1);

  const Pen = 10;
  const Ped = 10;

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
      if (keys["v"]) {
        const Knife = black_player_knife.current!;
        const bot2 = red_bot.current!;
        const bot1 = green_bot.current!;
        const Player = black_player.current!;

        let KnifeReact = Knife.getBoundingClientRect();
        let RedBot = bot2.getBoundingClientRect();

        const collide =
          KnifeReact.left < RedBot.right &&
          KnifeReact.right > RedBot.left &&
          KnifeReact.top < RedBot.bottom &&
          KnifeReact.bottom > RedBot.top;

        if (collide) {
          red_bot_heart_one();
        }

        let GreenBot = bot1.getBoundingClientRect();

        const collide3 =
          KnifeReact.left < GreenBot.right &&
          KnifeReact.right > GreenBot.left &&
          KnifeReact.top < GreenBot.bottom &&
          KnifeReact.bottom > GreenBot.top;

        if (collide3) {
          green_bot_heart_one();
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
      if (keys["0"]) {
        const Knife2 = blue_player_knife.current!;
        const Player2 = blue_player.current!;
        const bot1 = green_bot.current!;
        const bot2 = red_bot.current!;

        let KnifeReact2 = Knife2.getBoundingClientRect();
        let GreenBot = bot1.getBoundingClientRect();
        let RedBot = bot2.getBoundingClientRect();

        const collide2 =
          KnifeReact2.left < GreenBot.right &&
          KnifeReact2.right > GreenBot.left &&
          KnifeReact2.top < GreenBot.bottom &&
          KnifeReact2.bottom > GreenBot.top;

        if (collide2) {
          green_bot_heart_one();
        }

        const collide3 =
          KnifeReact2.left < RedBot.right &&
          KnifeReact2.right > RedBot.left &&
          KnifeReact2.top < RedBot.bottom &&
          KnifeReact2.bottom > RedBot.top;

        if (collide3) {
          red_bot_heart_one();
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

  useEffect(() => {
    const interval = setInterval(() => {
      const random = [1, 2, 3, 4];
      const newSon = random[Math.floor(Math.random() * random.length)];
      set_Bot2_move(newSon);
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  // --- green bot ---
  function top1() {
    gby.current -= Pen;
    green_bot.current!.style.marginTop = gby.current + "px";
    green_bot.current!.style.transform = "rotate(-90deg)";
  }
  function bottom1() {
    gby.current += Pen;
    green_bot.current!.style.marginTop = gby.current + "px";
    green_bot.current!.style.transform = "rotate(90deg)";
  }
  function left1() {
    gbx.current -= Pen;
    green_bot.current!.style.marginLeft = gbx.current + "px";
    green_bot.current!.style.transform = "rotate(-180deg)";
  }
  function right1() {
    gbx.current += Pen;
    green_bot.current!.style.marginLeft = gbx.current + "px";
    green_bot.current!.style.transform = "rotate(0deg)";
  }
  function shoots1() {
    const Knife2 = green_bot_knife.current!;
    const Player2 = blue_player.current!;
    const bot1 = green_bot.current!;
    const bot2 = red_bot.current!;
    const Player1 = black_player.current!;

    let KnifeReact2 = Knife2.getBoundingClientRect();
    let GreenBot = bot1.getBoundingClientRect();
    let RedBot = bot2.getBoundingClientRect();
    let BlackPlayer = Player1.getBoundingClientRect();
    let BluePlayer = Player2.getBoundingClientRect();

    const collide2 =
      KnifeReact2.left < BlackPlayer.right &&
      KnifeReact2.right > BlackPlayer.left &&
      KnifeReact2.top < BlackPlayer.bottom &&
      KnifeReact2.bottom > BlackPlayer.top;

    if (collide2) {
      black_player_heart_one();
    }

    const collide3 =
      KnifeReact2.left < BluePlayer.right &&
      KnifeReact2.right > BluePlayer.left &&
      KnifeReact2.top < BluePlayer.bottom &&
      KnifeReact2.bottom > BluePlayer.top;

    if (collide3) {
      blue_player_heart_one();
    }

    green_bot_knife.current!.style.transform = "rotate(60deg)";
    green_bot_knife.current!.style.marginTop = "50px";
    green_bot_knife.current!.style.marginLeft = "140px";
    setTimeout(() => {
      green_bot_knife.current!.style.transform = "rotate(80deg)";
      green_bot_knife.current!.style.marginTop = "70px";
      green_bot_knife.current!.style.marginLeft = "120px";
    }, 100);
  }

  useEffect(() => {
    const interval2 = setInterval(() => {
      const random = [1, 2, 3, 4];
      const newSon = random[Math.floor(Math.random() * random.length)];
      set_Bot1_move(newSon);
    }, 1000);

    return () => clearInterval(interval2);
  }, []);

  useEffect(() => {
    if (!green_bot.current) return;

    const moveInterval = setInterval(() => {
      if (Bot1_move === 1) top1();
      else if (Bot1_move === 2) bottom1();
      else if (Bot1_move === 3) left1();
      else if (Bot1_move === 4) right1();

      if (green_bot.current) {
        green_bot.current.style.left = gbx.current + "px";
        green_bot.current.style.top = gby.current + "px";
      }

      console.log("green_bot:", gbx.current, gby.current);
    }, 250);

    return () => clearInterval(moveInterval);
  }, [Bot1_move, green_bot]);

  function top2() {
    rby.current -= Pen;
    red_bot.current!.style.marginTop = rby.current + "px";
    red_bot.current!.style.transform = "rotate(-90deg)";
  }
  function bottom2() {
    rby.current += Pen;
    red_bot.current!.style.marginTop = rby.current + "px";
    red_bot.current!.style.transform = "rotate(90deg)";
  }
  function left2() {
    rbx.current -= Pen;
    red_bot.current!.style.marginLeft = rbx.current + "px";
    red_bot.current!.style.transform = "rotate(-180deg)";
  }
  function right2() {
    rbx.current += Pen;
    red_bot.current!.style.marginLeft = rbx.current + "px";
    red_bot.current!.style.transform = "rotate(0deg)";
  }
  function shoots2() {
    const Knife2 = red_bot_knife.current!;
    const Player2 = blue_player.current!;
    const bot1 = green_bot.current!;
    const bot2 = red_bot.current!;
    const Player1 = black_player.current!;

    let KnifeReact2 = Knife2.getBoundingClientRect();
    let GreenBot = bot1.getBoundingClientRect();
    let RedBot = bot2.getBoundingClientRect();
    let BlackPlayer = Player1.getBoundingClientRect();
    let BluePlayer = Player2.getBoundingClientRect();

    const collide2 =
      KnifeReact2.left < BlackPlayer.right &&
      KnifeReact2.right > BlackPlayer.left &&
      KnifeReact2.top < BlackPlayer.bottom &&
      KnifeReact2.bottom > BlackPlayer.top;

    if (collide2) {
      black_player_heart_one();
    }

    const collide3 =
      KnifeReact2.left < BluePlayer.right &&
      KnifeReact2.right > BluePlayer.left &&
      KnifeReact2.top < BluePlayer.bottom &&
      KnifeReact2.bottom > BluePlayer.top;

    if (collide3) {
      blue_player_heart_one();
    }

    red_bot_knife.current!.style.transform = "rotate(60deg)";
    red_bot_knife.current!.style.marginTop = "50px";
    red_bot_knife.current!.style.marginLeft = "140px";
    setTimeout(() => {
      red_bot_knife.current!.style.transform = "rotate(80deg)";
      red_bot_knife.current!.style.marginTop = "70px";
      red_bot_knife.current!.style.marginLeft = "120px";
    }, 200);
  }

  useEffect(() => {
    const interval2 = setInterval(() => {
      const random = [1, 2, 3, 4];
      const newSon = random[Math.floor(Math.random() * random.length)];
      set_Bot1_move(newSon);
    }, 1000);
    return () => clearInterval(interval2);
  }, []);

  useEffect(() => {
    if (!red_bot.current) return;

    const moveInterval = setInterval(() => {
      if (Bot2_move === 1) top2();
      else if (Bot2_move === 2) bottom2();
      else if (Bot2_move === 3) left2();
      else if (Bot2_move === 4) right2();
    }, 250); // harakat tezligi

    const shoots = setInterval(() => {
      shoots1();
      shoots2();
    }, 200);

    return () => clearInterval(moveInterval);
    clearInterval(shoots);
  }, [Bot2_move]);

  return (
    <div className="Container-vs">
      <div ref={BlackplayerW} className="BlackplayerW">
        <h1>
          Two Players <br /> Winner
        </h1>
        <Link href={"/"}>
          <button>Back</button>
        </Link>
      </div>
      <div ref={BlueplayerW} className="BlueplayerW">
        <h1>
          Two Bots <br /> Winner
        </h1>
        <Link href={"/"}>
          <button>Back</button>
        </Link>
      </div>
      <h1 ref={bckph} className="black_player_heart-2">
        {black_player_heart}
        <span className="mini">Black</span>
      </h1>
      <h1 ref={bueph} className="blue_player_heart-2">
        {blue_player_heart}
        <span className="mini">Blue</span>
      </h1>
      <div className="main">
        <div ref={black_player} className="black-player-2">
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

        <h1 ref={gboth} className="green-bot-heart">
          <span className="mini">Green</span>
          {green_bot_heart}
        </h1>
        <h1 ref={rboth} className="red-bot-heart">
          <span className="mini">Red</span>
          {red_bot_heart}
        </h1>

        <div ref={blue_player} className="blue-player-2">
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

      <div className="botes">
        <div className="bot1">
          <div ref={green_bot} className="green-bot">
            <Image
              ref={green_bot_img}
              className="img"
              src={"/drawing4.svg"}
              alt="Error"
              width={5}
              height={5}
            />
            <Image
              ref={green_bot_knife}
              className="Knife"
              src={"/Knife.svg"}
              alt="Error"
              width={5}
              height={5}
            />
          </div>
        </div>

        <div className="bot2">
          <div ref={red_bot} className="red-bot">
            <Image
              ref={red_bot_img}
              className="img"
              src={"/drawing3.svg"}
              alt="Error"
              width={5}
              height={5}
            />
            <Image
              ref={red_bot_knife}
              className="Knife"
              src={"/Knife.svg"}
              alt="Error"
              width={50}
              height={50}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameVsTpBt;
