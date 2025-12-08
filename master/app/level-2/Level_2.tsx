"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

function Level_2() {
  const black_player = useRef<HTMLDivElement | null>(null);
  const black_player_img = useRef<HTMLImageElement | null>(null);
  const blue_player = useRef<HTMLDivElement | null>(null);
  const blue_player_img = useRef<HTMLImageElement | null>(null);
  const black_player_knife = useRef<HTMLImageElement | null>(null);
  const blue_player_knife = useRef<HTMLImageElement | null>(null);
  const green_bot = useRef<HTMLDivElement | null>(null);
  const green_bot_knife = useRef<HTMLImageElement | null>(null);
  const [green_bot_heart, set_green_bot_heart] = useState(100);
  const gboth = useRef<HTMLHRElement | null>(null);
  const green_bot_img = useRef<HTMLImageElement | null>(null);
  const [Bot2_move, set_Bot2_move] = useState(1);
  const BlackplayerW = useRef<HTMLDivElement | null>(null);
  const BlueplayerW = useRef<HTMLDivElement | null>(null);
  const [black_player_heart, set_black_player_heart] = useState(100);
  const [blue_player_heart, set_blue_player_heart] = useState(100);
  const [blue_player_number, set_blue_player_number] = useState(1);
  const bckph = useRef<HTMLHRElement | null>(null);
  const bueph = useRef<HTMLHRElement | null>(null);
  const barier = useRef<HTMLDivElement | null>(null);
  const barier_2 = useRef<HTMLDivElement | null>(null);
  const barier_3 = useRef<HTMLDivElement | null>(null);
  const barier_4 = useRef<HTMLDivElement | null>(null);
  const barier_5 = useRef<HTMLDivElement | null>(null);
  const barier_6 = useRef<HTMLDivElement | null>(null);
  const barier_7 = useRef<HTMLDivElement | null>(null);
  const barier_8 = useRef<HTMLDivElement | null>(null);
  const maydon = useRef<HTMLDivElement | null>(null);
  const [Za, setZa] = useState("Topshiriq oltin gul ni o'g'irlash");
  const Mexit = useRef<HTMLDivElement | null>(null);
  const og1 = useRef<HTMLDivElement | null>(null);
  const og2 = useRef<HTMLDivElement | null>(null);
  const [Topshiriq, setTopshiriq] = useState(1);
  const Ktch = useRef<HTMLDivElement | null>(null);

  const black_player_heart_one = () => {
    set_black_player_heart((prev) => prev - 1);
  };
  const blue_player_heart_one = () => {
    set_blue_player_heart((prev) => prev - 1);
  };
  const green_bot_heart_one = () => {
    set_green_bot_heart((prev) => prev - 1);
  };

  const bckx = useRef(1);
  const bcky = useRef(1);
  const Pck = 10;

  const buex = useRef(1);
  const buey = useRef(1);
  const Pue = 10;

  const grnx = useRef(1);
  const grny = useRef(1);
  const Prn = 10;

  if (blue_player_heart == 0 || blue_player_heart < 0) {
    blue_player.current!.style.display = "none";
  }
  if (black_player_heart == 0 || black_player_heart < 0) {
    black_player.current!.style.display = "none";
    setTimeout(() => {
      set_black_player_heart(0);
    }, 100);
    setTimeout(() => {
      BlueplayerW.current!.style.display = "flex";
    }, 1000);
  }

  if (green_bot_heart == 0 || green_bot_heart < 0) {
    green_bot.current!.style.display = "none";

    setTimeout(() => {
      set_green_bot_heart(0);
    }, 500);
  }

  if (Topshiriq == 2) {
    setTimeout(() => {
      setZa("Topshiriq bajarildi endi sur");
    }, 1000);

    const Mexitt = Mexit.current!;
    const blackp = black_player.current!;

    const mexit = Mexitt.getBoundingClientRect();
    const blapla = blackp.getBoundingClientRect();

    const collide2 =
      mexit.left < blapla.right &&
      mexit.right > blapla.left &&
      mexit.top < blapla.bottom &&
      mexit.bottom > blapla.top

    if (collide2) {
      BlackplayerW.current!.style.display = "flex";
    }

    Mexit.current!.style.display = "flex";
  }      

  function isColliding(a: HTMLElement | null, b: HTMLElement | null) {
    if (!a || !b) return false; // agar null bo‘lsa collision yo‘q deb hisoblaymiz
    const A = a.getBoundingClientRect();
    const B = b.getBoundingClientRect();

    return !(
      A.right < B.left ||
      A.left > B.right ||
      A.bottom < B.top ||
      A.top > B.bottom
    );
  }

  useEffect(() => {
    const keys: Record<string, boolean> = {};

    const handleKeyDown = (e: KeyboardEvent) => {
      keys[e.key] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys[e.key] = false;
    };

    const movePlayers = () => {
      const player = black_player.current!;
      const barrier = barier.current!;
      const barrier_2_el = barier_2.current!;
      const barrier_3_el = barier_3.current!;
      const barrier_4_el = barier_4.current!;
      const barrier_5_el = barier_5.current!;
      const barrier_6_el = barier_6.current!;
      const barrier_7_el = barier_7.current!;
      const barrier_8_el = barier_8.current!;
      const otng1 = og1.current!;
      const otng2 = og2.current!;
      let newX = bckx.current;
      let newY = bcky.current;

      const olting1 = otng1.getBoundingClientRect();
      const olting2 = otng2.getBoundingClientRect();
      const BlackPlayer = player.getBoundingClientRect();
      const KTch = Ktch.current!;
      const KTCH = KTch.getBoundingClientRect();

      const tekshv =
        BlackPlayer.left < olting1.right &&
        BlackPlayer.right > olting1.left &&
        BlackPlayer.top < olting1.bottom &&
        BlackPlayer.bottom > olting1.top;

      if (tekshv) {
        Ktch.current!.style.display = "flex"
      } else {
        setTimeout(() => {
          Ktch.current!.style.display = "none"
        }, 500)
      }

      if (keys["g"]) {
        const tekv =
          BlackPlayer.left < olting1.right &&
          BlackPlayer.right > olting1.left &&
          BlackPlayer.top < olting1.bottom &&
          BlackPlayer.bottom > olting1.top;

        if (tekv) {
          otng1.style.display = "none"
          otng2.style.display = "flex"
          setTopshiriq(2)
        }
      }

      // ——— Tugmalar orqali yangi koordinatalarni hisoblash ———
      if (keys["w"]) {
        newY -= Pck;
        player.style.transform = "rotate(-90deg)";
      }
      if (keys["s"]) {
        newY += Pck;
        player.style.transform = "rotate(90deg)";
      }
      if (keys["a"]) {
        newX -= Pck;
        player.style.transform = "rotate(-180deg)";
      }
      if (keys["d"]) {
        newX += Pck;
        player.style.transform = "rotate(0deg)";
      }

      if (keys["v"]) {
        const Knife = black_player_knife.current!;
        const Player2 = blue_player.current!;
        const Player = black_player.current!;
        const bot = green_bot.current!;

        let KnifeReact = Knife.getBoundingClientRect();
        let bluePlayer = Player2.getBoundingClientRect();
        const bott = bot.getBoundingClientRect();

        const collide =
          KnifeReact.left < bluePlayer.right &&
          KnifeReact.right > bluePlayer.left &&
          KnifeReact.top < bluePlayer.bottom &&
          KnifeReact.bottom > bluePlayer.top;

        if (collide) {
          blue_player_heart_one();
        }

        const collideB1 =
          KnifeReact.left < bott.right &&
          KnifeReact.right > bott.left &&
          KnifeReact.top < bott.bottom &&
          KnifeReact.bottom > bott.top;

        if (collideB1) {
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

      // ——— Vaqtincha joyni qo‘llab, tekshiramiz ———
      player.style.marginLeft = newX + "px";
      player.style.marginTop = newY + "px";

      // Agar barier bilan urilsa — eski joyga qaytaramiz
      if (isColliding(player, barrier)) {
        player.style.marginLeft = bckx.current + "px";
        player.style.marginTop = bcky.current + "px";
      } else if (isColliding(player, barrier_2_el)) {
        player.style.marginLeft = bckx.current + "px";
        player.style.marginTop = bcky.current + "px";
      } else if (isColliding(player, barrier_3_el)) {
        player.style.marginLeft = bckx.current + "px";
        player.style.marginTop = bcky.current + "px";
      } else if (isColliding(player, barrier_4_el)) {
        player.style.marginLeft = bckx.current + "px";
        player.style.marginTop = bcky.current + "px";
      } else if (isColliding(player, barrier_5_el)) {
        player.style.marginLeft = bckx.current + "px";
        player.style.marginTop = bcky.current + "px";
      } else if (isColliding(player, barrier_6_el)) {
        player.style.marginLeft = bckx.current + "px";
        player.style.marginTop = bcky.current + "px";
      } else if (isColliding(player, barrier_7_el)) {
        player.style.marginLeft = bckx.current + "px";
        player.style.marginTop = bcky.current + "px";
      } else if (isColliding(player, barrier_8_el)) {
        player.style.marginLeft = bckx.current + "px";
        player.style.marginTop = bcky.current + "px";
      } else {
        bckx.current = newX;
        bcky.current = newY;
      }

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

  // black tugashi /////////////////////////////////////////////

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
    if (!blue_player.current) return;

    const oldY = buey.current;
    buey.current -= Pue;

    blue_player.current.style.top = buey.current + "px";
    blue_player.current.style.transform = "rotate(-90deg)";

    const barriers = [
      barier.current,
      barier_2.current,
      barier_3.current,
      barier_4.current,
      barier_5.current,
      barier_6.current,
      barier_7.current,
      barier_8.current,
    ];

    const collided = barriers.some(b => b && isColliding(blue_player.current, b));

    if (collided) {
      buey.current = oldY; // qaytar
      blue_player.current.style.top = oldY + "px";
    }
  }


  function bottom() {
    if (!blue_player.current) return;

    const oldY = buey.current;
    buey.current += Pue;

    blue_player.current.style.top = buey.current + "px";
    blue_player.current.style.transform = "rotate(90deg)";

    const barriers: (HTMLElement | null)[] = [
      barier.current,
      barier_2.current,
      barier_3.current,
      barier_4.current,
      barier_5.current,
      barier_6.current,
      barier_7.current,
      barier_8.current
    ];

    const collided = barriers.some(b => b && isColliding(blue_player.current, b));

    if (collided) {
      buey.current = oldY;
      blue_player.current.style.top = oldY + "px";
    }
  }


  function left() {
    if (!blue_player.current) return;

    const oldX = buex.current;
    buex.current -= Pue;

    blue_player.current.style.left = buex.current + "px";
    blue_player.current.style.transform = "rotate(-180deg)";

    const barriers: (HTMLElement | null)[] = [
      barier.current,
      barier_2.current,
      barier_3.current,
      barier_4.current,
      barier_5.current,
      barier_6.current,
      barier_7.current,
      barier_8.current
    ];


    const collided = barriers.some(b => b && isColliding(blue_player.current, b));

    if (collided) {
      buex.current = oldX;
      blue_player.current.style.left = oldX + "px";
    }
  }


  function right() {
    if (!blue_player.current) return;

    const oldX = buex.current;
    buex.current += Pue;

    blue_player.current.style.left = buex.current + "px";
    blue_player.current.style.transform = "rotate(0deg)";

    const barriers: (HTMLElement | null)[] = [
      barier.current,
      barier_2.current,
      barier_3.current,
      barier_4.current,
      barier_5.current,
      barier_6.current,
      barier_7.current,
      barier_8.current
    ];


    const collided = barriers.some(b => b && isColliding(blue_player.current, b));

    if (collided) {
      buex.current = oldX;
      blue_player.current.style.left = oldX + "px";
    }
  }


  function isColliding(a, b) {
    if (!a || !b) return false;
    const A = a.getBoundingClientRect();
    const B = b.getBoundingClientRect();

    return !(
      A.right < B.left ||
      A.left > B.right ||
      A.bottom < B.top ||
      A.top > B.bottom
    );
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

    const maydoncha = maydon.current!.getBoundingClientRect();
    const black_player_cha = black_player.current!.getBoundingClientRect();

    const tek =
      maydoncha.left < black_player_cha.right &&
      maydoncha.right > black_player_cha.left &&
      maydoncha.top < black_player_cha.bottom &&
      maydoncha.bottom > black_player_cha.top

    if (tek) {
      if (!blue_player.current) return;

      const moveInterval = setInterval(() => {
        if (blue_player_number === 1) top();
        else if (blue_player_number === 2) bottom();
        else if (blue_player_number === 3) left();
        else if (blue_player_number === 4) right();
      }, 100);

      return () => clearInterval(moveInterval);
    }


  }, [blue_player_number]);

  // blue player turgashi /////////////////////////////////////////////////////////////////


  useEffect(() => {
    const interval = setInterval(() => {
      const random = [1, 2, 3, 4];
      const newSon = random[Math.floor(Math.random() * random.length)];
      set_Bot2_move(newSon);
    }, 1000);

    const zarba2 = setInterval(() => {
      shoots2();
    }, 20);

    return () => {
      clearInterval(interval);
      clearInterval(zarba2);
    };
  }, []);

  function top2() {
    if (!green_bot.current) return;

    const oldY = grny.current;
    grny.current -= Prn;

    green_bot.current.style.top = grny.current + "px";
    green_bot.current.style.transform = "rotate(-90deg)";

    const barriers = [
      barier.current,
      barier_2.current,
      barier_3.current,
      barier_4.current,
      barier_5.current,
      barier_6.current,
      barier_7.current,
      barier_8.current,
    ];

    const collided = barriers.some(b => b && isColliding(green_bot.current, b));

    if (collided) {
      grny.current = oldY; // qaytar
      green_bot.current!.style.top = oldY + "px";
    }
  }


  function bottom2() {
    if (!green_bot.current) return;

    const oldY = grny.current;
    grny.current += Prn;

    green_bot.current.style.top = grny.current + "px";
    green_bot.current.style.transform = "rotate(90deg)";

    const barriers: (HTMLElement | null)[] = [
      barier.current,
      barier_2.current,
      barier_3.current,
      barier_4.current,
      barier_5.current,
      barier_6.current,
      barier_7.current,
      barier_8.current
    ];

    const collided = barriers.some(b => b && isColliding(green_bot.current, b));

    if (collided) {
      grny.current = oldY;
      green_bot.current!.style.top = oldY + "px";
    }
  }


  function left2() {
    if (!green_bot.current) return;

    const oldX = grnx.current;
    grnx.current -= Prn;

    green_bot.current.style.left = grnx.current + "px";
    green_bot.current.style.transform = "rotate(-180deg)";

    const barriers: (HTMLElement | null)[] = [
      barier.current,
      barier_2.current,
      barier_3.current,
      barier_4.current,
      barier_5.current,
      barier_6.current,
      barier_7.current,
      barier_8.current
    ];


    const collided = barriers.some(b => b && isColliding(green_bot.current, b));

    if (collided) {
      grnx.current = oldX;
      green_bot.current!.style.left = oldX + "px";
    }
  }


  function right2() {
    if (!green_bot.current) return;

    const oldX = grnx.current;
    grnx.current += Prn;

    green_bot.current.style.left = grnx.current + "px";
    green_bot.current.style.transform = "rotate(0deg)";

    const barriers: (HTMLElement | null)[] = [
      barier.current,
      barier_2.current,
      barier_3.current,
      barier_4.current,
      barier_5.current,
      barier_6.current,
      barier_7.current,
      barier_8.current
    ];


    const collided = barriers.some(b => b && isColliding2(green_bot.current, b));

    if (collided) {
      grnx.current = oldX;
      green_bot.current!.style.left = oldX + "px";
    }
  }


  function isColliding2(a, b) {
    if (!a || !b) return false;
    const A = a.getBoundingClientRect();
    const B = b.getBoundingClientRect();

    return !(
      A.right < B.left ||
      A.left > B.right ||
      A.bottom < B.top ||
      A.top > B.bottom
    );
  }



  function shoots2() {
    const Knife2 = green_bot_knife.current!;
    const Player2 = green_bot.current!;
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

    const maydoncha = maydon.current!.getBoundingClientRect();
    const black_player_cha = black_player.current!.getBoundingClientRect();

    const tek2 =
      maydoncha.left < black_player_cha.right &&
      maydoncha.right > black_player_cha.left &&
      maydoncha.top < black_player_cha.bottom &&
      maydoncha.bottom > black_player_cha.top

    if (tek2) {
      if (!green_bot.current) return;

      const moveInterval = setInterval(() => {
        if (Bot2_move === 1) top2();
        else if (Bot2_move === 2) bottom2();
        else if (Bot2_move === 3) left2();
        else if (Bot2_move === 4) right2();
      }, 100);

      return () => clearInterval(moveInterval);
    }


  }, [Bot2_move]);

  return (
    <div className="con-1">
      <div ref={Mexit} className="Mexit">
        Exit
      </div>
      <h1 className="Za">{Za}</h1>
      <div ref={BlackplayerW} className="BlackplayerW">
        <h1>
          Topshiriq <br /> bajarildi
        </h1>
        <Link href={"/"}>
          <button>Back</button>
        </Link>
      </div>
      <div ref={BlueplayerW} className="BlueplayerW">
        <h1>
          Topshiriq <br /> bajarilmadi
        </h1>
        <Link href={"/"}>
          <button>Back</button>
        </Link>
      </div>
      <div ref={barier_6} className="barier-6"></div>
      <div ref={barier_7} className="barier-7"></div>
      <div ref={barier_8} className="barier-8-2"></div>

      <h1 ref={bckph} className="black_player_heart">
        {black_player_heart}
      </h1>
      <Image
        className="BIMG"
        src={"/Background-1.png"}
        alt="Error"
        width={1000}
        height={1000}
      />
      <div className="player">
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
          <div ref={og2} className="oltinGul2">
            <Image className="O_gul2" src={"/oltin_gul.svg"} alt="Error" width={50} height={50} />
          </div>
        </div>
      </div>
      <div className="bot">
        <div ref={maydon} className="maydon"></div>
        <div ref={blue_player} className="blue-player">
          <h1 className="blue_player_heart-3">{blue_player_heart}</h1>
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
      <div className="bott1">
        <div ref={green_bot} className="green-bot2">
          <h1 ref={gboth} className="green-bot3-heart">{green_bot_heart}</h1>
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
      <div className="House">
        <Image
          className="Polt"
          src={"/Pol.png"}
          alt="Error"
          width={500}
          height={500}
        />
        <div ref={og1} className="oltinGul">
          <div ref={Ktch} className="Ktch">G
            <div className="bsh"></div>
          </div>
          <Image className="O_gul" src={"/oltin_gul.svg"} alt="Error" width={50} height={50} />
        </div>
        <div ref={barier} className="barier"></div>
        <div ref={barier_2} className="barier-2"></div>
        <div ref={barier_3} className="barier-3"></div>
        <div ref={barier_4} className="barier-4"></div>
        <div ref={barier_5} className="barier-5"></div>
        <div className="Rleft">
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image
            className="Polm"
            src={"/Pol.png"}
            alt="Error"
            width={50}
            height={50}
          />
          <Image
            className="Polm"
            src={"/Pol.png"}
            alt="Error"
            width={150}
            height={150}
          />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
        </div>
        <div className="Rright-2">
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
        </div>
        <div className="Rtop">
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
        </div>
        <div className="Rbottom">
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
          <Image src={"/rock.png"} alt="Error" width={50} height={50} />
        </div>
      </div>
    </div>
  );
}

export default Level_2;
