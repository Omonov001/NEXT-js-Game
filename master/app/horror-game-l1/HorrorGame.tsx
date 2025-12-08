"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useContext, useEffect, useRef, useState } from "react";
import { MusicContext } from "../layout";

function HorrorGame() {
    const black_player = useRef<HTMLDivElement | null>(null);
    const black_player_img = useRef<HTMLImageElement | null>(null);
    const blue_player = useRef<HTMLDivElement | null>(null);
    const BlackplayerW = useRef<HTMLDivElement | null>(null);
    const BlueplayerW = useRef<HTMLDivElement | null>(null);
    const barier = useRef<HTMLDivElement | null>(null);
    const barier_2 = useRef<HTMLDivElement | null>(null);
    const barier_3 = useRef<HTMLDivElement | null>(null);
    const barier_4 = useRef<HTMLDivElement | null>(null);
    const barier_4_2 = useRef<HTMLDivElement | null>(null);
    const barier_5 = useRef<HTMLDivElement | null>(null);
    const barier_6 = useRef<HTMLDivElement | null>(null);
    const barier_7 = useRef<HTMLDivElement | null>(null);
    const barier_8 = useRef<HTMLDivElement | null>(null);
    const barier_9 = useRef<HTMLDivElement | null>(null);
    const barier_10 = useRef<HTMLDivElement | null>(null);
    const eshik = useRef<HTMLImageElement | null>(null);
    const ksc = useRef<HTMLDivElement | null>(null);
    const maydon = useRef<HTMLDivElement | null>(null);
    const eshik3 = useRef<HTMLImageElement | null>(null);
    const ksc3 = useRef<HTMLDivElement | null>(null);
    const ksc4 = useRef<HTMLDivElement | null>(null);
    const ksc5 = useRef<HTMLDivElement | null>(null);
    const ksc6 = useRef<HTMLDivElement | null>(null);
    const ksc7 = useRef<HTMLDivElement | null>(null);
    const ksc8 = useRef<HTMLDivElement | null>(null);
    const ksc9 = useRef<HTMLDivElement | null>(null);
    const ksc10 = useRef<HTMLDivElement | null>(null);
    const ksc11 = useRef<HTMLDivElement | null>(null);
    const ksc12 = useRef<HTMLDivElement | null>(null);
    const maydon3 = useRef<HTMLDivElement | null>(null);
    const maydons = useRef<HTMLDivElement | null>(null);
    const maydonl = useRef<HTMLDivElement | null>(null);
    const maydonr = useRef<HTMLDivElement | null>(null);
    const maydonl2 = useRef<HTMLDivElement | null>(null);
    const maydonr2 = useRef<HTMLDivElement | null>(null);
    const shikaf = useRef<HTMLDivElement | null>(null);
    const shikaf2 = useRef<HTMLDivElement | null>(null);
    const hontaxta = useRef<HTMLDivElement | null>(null);
    const hontaxta2 = useRef<HTMLDivElement | null>(null);
    const shikaf3 = useRef<HTMLDivElement | null>(null);
    const shikaf4 = useRef<HTMLDivElement | null>(null);
    const shikaf5 = useRef<HTMLDivElement | null>(null);
    const hontaxta3 = useRef<HTMLDivElement | null>(null);
    const hontaxta4 = useRef<HTMLDivElement | null>(null);
    const mdn1 = useRef<HTMLDivElement | null>(null);
    const mdn2 = useRef<HTMLDivElement | null>(null);
    const mdn3 = useRef<HTMLDivElement | null>(null);
    const mdn4 = useRef<HTMLDivElement | null>(null);
    const mdn5 = useRef<HTMLDivElement | null>(null);
    const mdn6 = useRef<HTMLDivElement | null>(null);
    const mdn7 = useRef<HTMLDivElement | null>(null);
    const mdn8 = useRef<HTMLDivElement | null>(null);
    const mdn9 = useRef<HTMLDivElement | null>(null);
    const shk1 = useRef<HTMLDivElement | null>(null);
    const shk2 = useRef<HTMLDivElement | null>(null);
    const shk3 = useRef<HTMLDivElement | null>(null);
    const shk4 = useRef<HTMLDivElement | null>(null);
    const shk5 = useRef<HTMLDivElement | null>(null);
    const hti1 = useRef<HTMLDivElement | null>(null);
    const hti2 = useRef<HTMLDivElement | null>(null);
    const hti3 = useRef<HTMLDivElement | null>(null);
    const hti4 = useRef<HTMLDivElement | null>(null);
    const key_1 = useRef<HTMLDivElement | null>(null);
    const key_2 = useRef<HTMLDivElement | null>(null);
    const key_g_1 = useRef<HTMLDivElement | null>(null);
    const key_g_2 = useRef<HTMLDivElement | null>(null);
    const key_g_3 = useRef<HTMLDivElement | null>(null);
    const ghost_1 = useRef<HTMLDivElement | null>(null);
    const KSHK1 = useRef<HTMLDivElement | null>(null);
    const KSHK2 = useRef<HTMLDivElement | null>(null);
    const gsm = useRef<HTMLDivElement | null>(null);
    const key_3 = useRef<HTMLDivElement | null>(null);
    const Pjra = useRef<HTMLDivElement | null>(null);
    const Bolta = useRef<HTMLDivElement | null>(null);
    const Bolta_g = useRef<HTMLDivElement | null>(null);
    const blta = useRef<HTMLImageElement | null>(null);
    const Ext = useRef<HTMLImageElement | null>(null);
    const Mexit = useRef<HTMLDivElement | null>(null);
    const load = useRef<HTMLDivElement | null>(null)
    const Mtr = useRef<HTMLDivElement | null>(null)
    const Mtrn = useRef<HTMLDivElement | null>(null)
    const [loading, setloading] = useState("Loading...");
    const bdy = useRef<HTMLDivElement | null>(null);
    const [soundSrc, setsoundSrc] = useState("/ghost_sound.mp3");
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [GS, setGS] = useState(1);
    const kshkAudio = useRef<HTMLAudioElement | null>(null);
    const Monster_1Audio = useRef<HTMLAudioElement | null>(null);
    const Monster_2Audio = useRef<HTMLAudioElement | null>(null);
    const [pjrah, setPjrah] = useState(30);
    const [Task, setTask] = useState("");
    const [Time, setTime] = useState(30000);

    const { setMusicSrc } = useContext(MusicContext);


    useEffect(() => {
        setMusicSrc("/Horror-music-1.mp3");
    }, []);

    const pjh = () => {
        setPjrah((prev) => prev - 1);
    }

    if (pjrah == 0 || pjrah < 0) {
        Pjra.current!.style.display = "none"
        setTimeout(() => {
            Bolta_g.current!.style.display = "none"
            lock3.current = 2
        }, 100)
    }

    useEffect(() => {
        setTimeout(() => {
            setloading("1988-Yil 8-dekabr kuni Men O'z Jamoam bilan O'rmoni sayohat qilar edik")
        }, 1000)
        setTimeout(() => {
            setloading("Va men jamoam dan orta qolib adashib qoldim")
        }, 6000)
        setTimeout(() => {
            setloading("Biroq yaqinimda bir uy bor ekan")
        }, 11000)
        setTimeout(() => {
            setloading("Men u uy da tunab qolib ertaga jamoamni qidirmoqchi edim")
        }, 16000)
        setTimeout(() => {
            setloading("Biroq bari men o'ylagan dek bo'lmadi")
        }, 22000)
        setTimeout(() => {
            setloading("3:00 PM");
            if (load.current)
                load.current.style.background = "rgb(59,59,59,0.949)";
        }, 27000);

        setTimeout(() => {
            if (load.current)
                load.current.style.display = "none";
            setTask("Uyga Kir")
        }, Time);
    }, []);

    useEffect(() => {
        kshkAudio.current = new Audio("/bat_sound.mp3");
        kshkAudio.current.volume = 1;
    }, []);

    useEffect(() => {
        Monster_1Audio.current = new Audio("/Monster_sound_1.mp3");
        Monster_1Audio.current.volume = 1;
        Monster_1Audio.current.loop = true; // 🔥 qayta-qayta o‘ynaydi
    }, []);

    useEffect(() => {
        Monster_2Audio.current = new Audio("/Monster_scream_1.mp3");
        Monster_2Audio.current.volume = 1;
        Monster_2Audio.current.loop = true; // 🔥 qayta-qayta o‘ynaydi
    }, []);

    // HorrorGame ichida movePlayers dan tashqarida (useEffect ichida) yozamiz:
    useEffect(() => {
        // audio faqat bir marta yaratiladi
        if (!audioRef.current) {
            const audio = new Audio(soundSrc);
            audio.loop = false; // <-- faqat bir marta o‘ynaydi
            audio.volume = 1;
            audioRef.current = audio;
        }

    }, [soundSrc]);

    // GS o'zgarganda audio play/pause qilamiz
    useEffect(() => {
        if (!audioRef.current) return;

        if (GS === 2) {
            audioRef.current.play().catch(err => console.log("Audio play error:", err));
            if (gsm.current) gsm.current.style.display = "none";
            eshik.current!.style.transform = "rotate(0deg)"
            eshik.current!.style.marginTop = "292px"
            eshik.current!.style.marginLeft = "979px"
            barier_9.current!.style.display = "flex"
            maydon.current!.style.display = "none"
        } else if (GS === 1) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
            if (gsm.current) gsm.current.style.display = "block";
        }
    }, [GS]);


    // faqat bitta audio yaratiladi

    const bckx = useRef(1);
    const bcky = useRef(1);
    const Pck = 10;

    const trx = useRef(1);
    const trx2 = useRef(1);
    const trx3 = useRef(1);

    const shko1 = useRef(1);
    const shko2 = useRef(1);
    const shko3 = useRef(1);
    const shko4 = useRef(1);
    const shko5 = useRef(1);

    const htai1 = useRef(1);
    const htai2 = useRef(1);
    const htai3 = useRef(1);
    const htai4 = useRef(1);

    const scrm = useRef(1)
    const scrm2 = useRef(1)
    const scrm3 = useRef(1)
    const scrm4 = useRef(1)
    const scrm5 = useRef(1)

    const lock = useRef(1);
    const lock2 = useRef(1);
    const lock3 = useRef(1);

    const Pjraz = useRef(3);
    const btag = useRef(1);

    const Mtrd = useRef(1);
    const Mtrl = useRef(3200);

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
            const barrier_4_2 = barier_4_2.current!;
            const barrier_5_el = barier_5.current!;
            const barrier_6_el = barier_6.current!;
            const barrier_7_el = barier_7.current!;
            const barrier_8_el = barier_8.current!;
            const barrier_9_el = barier_9.current!;
            const barrier_10_el = barier_10.current!;
            const shkf = shikaf.current!;
            const shkf2 = shikaf2.current!;
            const hta = hontaxta.current!;
            const hta2 = hontaxta2.current!;
            const shkf3 = shikaf3.current!;
            const shkf4 = shikaf4.current!;
            const shkf5 = shikaf5.current!;
            const hta3 = hontaxta3.current!;
            const hta4 = hontaxta4.current!;
            let newX = bckx.current;
            let newY = bcky.current;
            const bdyc = bdy.current!;


            const A = player!.getBoundingClientRect();
            const B = maydon.current!.getBoundingClientRect();
            const B2 = maydon3.current!.getBoundingClientRect();
            const D = maydonl.current!.getBoundingClientRect();
            const C = maydonr.current!.getBoundingClientRect();
            const D2 = maydonl2.current!.getBoundingClientRect();
            const C2 = maydonr2.current!.getBoundingClientRect();
            const M = gsm.current!.getBoundingClientRect();
            const ksc_4 = ksc4.current!.getBoundingClientRect();
            const ksc_5 = ksc5.current!.getBoundingClientRect();
            const ksc_6 = ksc6.current!.getBoundingClientRect();
            const ksc_7 = ksc7.current!.getBoundingClientRect();
            const ksc_8 = ksc8.current!.getBoundingClientRect();
            const ksc_9 = ksc9.current!.getBoundingClientRect();
            const ksc_10 = ksc10.current!.getBoundingClientRect();
            const ksc_11 = ksc11.current!.getBoundingClientRect();
            const ksc_12 = ksc12.current!.getBoundingClientRect();
            const shkf_1 = shkf.getBoundingClientRect();
            const shkf_2 = shkf2.getBoundingClientRect();
            const shkf_3 = shkf3.getBoundingClientRect();
            const shkf_4 = shkf4.getBoundingClientRect();
            const shkf_5 = shkf5.getBoundingClientRect();
            const hta_1 = hta.getBoundingClientRect();
            const hta_2 = hta2.getBoundingClientRect();
            const hta_3 = hta3.getBoundingClientRect();
            const hta_4 = hta4.getBoundingClientRect();
            const mdn_1 = mdn1.current!.getBoundingClientRect();
            const mdn_2 = mdn2.current!.getBoundingClientRect();
            const mdn_3 = mdn3.current!.getBoundingClientRect();
            const mdn_4 = mdn4.current!.getBoundingClientRect();
            const mdn_5 = mdn5.current!.getBoundingClientRect();
            const mdn_6 = mdn6.current!.getBoundingClientRect();
            const mdn_7 = mdn7.current!.getBoundingClientRect();
            const mdn_8 = mdn8.current!.getBoundingClientRect();
            const mdn_9 = mdn9.current!.getBoundingClientRect();
            const Mt = Mtrn.current!.getBoundingClientRect();
            const MTR = Mtr.current!.getBoundingClientRect();


            const BP = black_player.current!.getBoundingClientRect();
            const getut = Ext.current!.getBoundingClientRect();

            const Mtrt =
                A.left < Mt.right &&
                A.right > Mt.left &&
                A.top < Mt.bottom &&
                A.bottom > Mt.top;

            if (Mtrt) {
                Mtr.current!.style.display = "flex"
                Mtr.current!.style.animation = "14s Monster"
                scrm4.current = 2;
                setMusicSrc("")

                if (scrm4.current === 2) {
                    if (Monster_1Audio.current) {
                        Monster_1Audio.current.currentTime = 0; // boshidan
                        Monster_1Audio.current.play();
                        Monster_1Audio.current.loop;
                    }
                    setTimeout(() => {
                        if (Monster_2Audio.current) {
                            Monster_2Audio.current.currentTime = 10000; // boshidan
                            Monster_2Audio.current.play();
                            Monster_2Audio.current.loop;
                        }
                    }, 3000)
                }

                setTask("Qooooooch!!!")

                setTimeout(() => {
                    Mtr.current!.style.display = "none"
                    if (Monster_1Audio.current && Monster_2Audio.current) { 
                        Monster_1Audio.current.loop = false;
                        Monster_2Audio.current.loop = false;
                    }
                }, 14000)
                setTimeout(() => {
                    Mtrn.current!.style.display = "none"
                })
            }

            const MP =
                A.left < MTR.right &&
                A.right > MTR.left &&
                A.top < MTR.bottom &&
                A.bottom > MTR.top;

            if (MP) {
                BlueplayerW.current!.style.display = "flex"
                black_player.current!.style.display = "none"
            }

            const GetOut =
                BP.left < getut.right &&
                BP.right > getut.left &&
                BP.top < getut.bottom &&
                BP.bottom > getut.top;

            if (GetOut) {
                setTimeout(() => {
                    BlackplayerW.current!.style.display = "flex"
                    black_player.current!.style.display = "none"
                }, 500)
            }

            // movePlayers ichida yoziladi:

            const A3 = black_player.current!.getBoundingClientRect();
            const B3 = maydons.current!.getBoundingClientRect();

            const tek =
                A3.left < B3.right &&
                A3.right > B3.left &&
                A3.top < B3.bottom &&
                A3.bottom > B3.top;

            //  faqat bir marta trigger bo‘lishi uchun
            if (tek && scrm.current === 1) {

                scrm.current = 2; // qayta chiqmasligi uchun

                setTimeout(() => {
                    setTask("Bu yerdan ket")
                }, 1000)

                setTimeout(() => {
                    setTask("eshik qulflanib qolibdi chiqish kalitini qidir")
                }, 3000)

                ghost_1.current!.style.display = "flex";

                console.log("ghost chiqdi!");

                setTask("Atrofni O'rgan")

                setTimeout(() => {
                    ghost_1.current!.style.display = "none";
                }, 300);
            }


            const MS =
                M.left < A.right &&
                M.right > A.left &&
                M.top < A.bottom &&
                M.bottom > A.top

            if (MS) {
                setGS(2)
            }

            const trm =
                D.left < A.right &&
                D.right > A.left &&
                D.top < A.bottom &&
                D.bottom > A.top

            if (trm) {
                bdyc.style.transform = "translateX(0px)"
                BlueplayerW.current!.style.marginLeft = "0px"
            }

            const trm2 =
                C.left < A.right &&
                C.right > A.left &&
                C.top < A.bottom &&
                C.bottom > A.top

            if (trm2) {
                bdyc.style.transform = "translateX(-820px)"
                BlueplayerW.current!.style.marginLeft = "820px"
            }

            const trm3 =
                D2.left < A.right &&
                D2.right > A.left &&
                D2.top < A.bottom &&
                D2.bottom > A.top

            if (trm3) {
                bdyc.style.transform = "translateX(-820px)"
                BlueplayerW.current!.style.marginLeft = "820px"
            }

            const trm4 =
                C2.left < A.right &&
                C2.right > A.left &&
                C2.top < A.bottom &&
                C2.bottom > A.top

            if (trm4) {
                bdyc.style.transform = "translateX(-2098px)"
                BlueplayerW.current!.style.marginLeft = "2098px"
            }

            const inside =
                A.left < B.right &&
                A.right > B.left &&
                A.top < B.bottom &&
                A.bottom > B.top;

            if (inside) {
                ksc.current!.style.display = "flex"
            }

            const inside2 =
                A.left < B2.right &&
                A.right > B2.left &&
                A.top < B2.bottom &&
                A.bottom > B2.top;

            // Agar o‘yinchi maydonga kirsa
            if (inside2) {
                ksc3.current!.style.display = "flex"; // "E" belgisi chiqadi
            } else {
                setTimeout(() => {
                    ksc3.current!.style.display = "none"; // maydon tark etilsa yashirilsin
                }, 500);
            }

            const inside4 =
                A.left < mdn_1.right &&
                A.right > mdn_1.left &&
                A.top < mdn_1.bottom &&
                A.bottom > mdn_1.top;

            // Agar o‘yinchi maydonga kirsa
            if (inside4) {
                ksc4.current!.style.display = "flex"; // "E" belgisi chiqadi
            } else {
                setTimeout(() => {
                    shk1.current!.style.display = "none"
                    ksc4.current!.style.display = "none"; // maydon tark etilsa yashirilsin
                }, 200);
            }

            if (inside4 && keys["e"] && shko1.current === 1) {
                shk1.current!.style.display = "flex"
                if (scrm2.current === 1) {
                    KSHK1.current!.style.display = "block";

                    setTimeout(() => {
                        KSHK1.current!.style.display = "none"
                    }, 350)

                    if (kshkAudio.current) {
                        kshkAudio.current.currentTime = 0; // boshidan
                        kshkAudio.current.play();
                    }

                    setTimeout(() => {
                        scrm2.current = 2
                    }, 100)
                } else {
                    KSHK1.current!.style.display = "none"
                }
                setTimeout(() => {
                    shko1.current = 2
                }, 500)
            } else if (inside4 && keys["e"] && shko1.current === 2) {
                shk1.current!.style.display = "none"
                setTimeout(() => {
                    shko1.current = 1
                }, 500)
            }

            const inside5 =
                A.left < mdn_2.right &&
                A.right > mdn_2.left &&
                A.top < mdn_2.bottom &&
                A.bottom > mdn_2.top;

            // Agar o‘yinchi maydonga kirsa
            if (inside5) {
                ksc5.current!.style.display = "flex"; // "E" belgisi chiqadi
            } else {
                setTimeout(() => {
                    shk2.current!.style.display = "none"
                    ksc5.current!.style.display = "none"; // maydon tark etilsa yashirilsin
                }, 500);
            }

            if (inside5 && keys["e"] && shko2.current === 1) {
                shk2.current!.style.display = "flex"
                setTimeout(() => {
                    shko2.current = 2
                }, 500)
            } else if (inside5 && keys["e"] && shko2.current === 2) {
                shk2.current!.style.display = "none"
                setTimeout(() => {
                    shko2.current = 1
                }, 500)
            }

            const inside6 =
                A.left < mdn_3.right &&
                A.right > mdn_3.left &&
                A.top < mdn_3.bottom &&
                A.bottom > mdn_3.top;

            // Agar o‘yinchi maydonga kirsa
            if (inside6) {
                ksc6.current!.style.display = "flex"; // "E" belgisi chiqadi
            } else {
                setTimeout(() => {
                    hti1.current!.style.display = "none"
                    ksc6.current!.style.display = "none"; // maydon tark etilsa yashirilsin
                }, 500);
            }

            if (inside6 && keys["e"] && htai1.current === 1) {
                hti1.current!.style.display = "flex"
                setTimeout(() => {
                    htai1.current = 2
                }, 500)
            } else if (inside6 && keys["e"] && htai1.current === 2) {
                hti1.current!.style.display = "none"
                setTimeout(() => {
                    htai1.current = 1
                }, 500)
            }

            const inside7 =
                A.left < mdn_4.right &&
                A.right > mdn_4.left &&
                A.top < mdn_4.bottom &&
                A.bottom > mdn_4.top;

            // Agar o‘yinchi maydonga kirsa
            if (inside7) {
                ksc7.current!.style.display = "flex"; // "E" belgisi chiqadi
            } else {
                setTimeout(() => {
                    hti2.current!.style.display = "none"
                    ksc7.current!.style.display = "none"; // maydon tark etilsa yashirilsin
                }, 500);
            }

            if (inside7 && keys["e"] && htai2.current === 1) {
                hti2.current!.style.display = "flex"
                setTimeout(() => {
                    htai2.current = 2
                }, 500)
            } else if (inside7 && keys["e"] && htai2.current === 2) {
                hti2.current!.style.display = "none"
                setTimeout(() => {
                    htai2.current = 1
                }, 500)
            }

            const inside8 =
                A.left < mdn_5.right &&
                A.right > mdn_5.left &&
                A.top < mdn_5.bottom &&
                A.bottom > mdn_5.top;

            // Agar o‘yinchi maydonga kirsa
            if (inside8) {
                ksc8.current!.style.display = "flex"; // "E" belgisi chiqadi
            } else {
                setTimeout(() => {
                    shk3.current!.style.display = "none"
                    ksc8.current!.style.display = "none"; // maydon tark etilsa yashirilsin
                }, 500);
            }

            if (inside8 && keys["e"] && shko3.current === 1 && lock3.current === 2) {
                shk3.current!.style.display = "flex"

                setTask("Kalitni olda bu yerdan sur")

                setTimeout(() => {
                    shko3.current = 2
                    Mtrn.current!.style.display = "flex"
                }, 500)
            } else if (inside8 && keys["e"] && lock3.current === 1) {
                setTask("Kalit top")
            } else if (inside8 && keys["e"] && shko3.current === 2) {
                shk3.current!.style.display = "none"
                setTimeout(() => {
                    shko3.current = 1
                }, 500)
            }


            const inside9 =
                A.left < mdn_6.right &&
                A.right > mdn_6.left &&
                A.top < mdn_6.bottom &&
                A.bottom > mdn_6.top;

            // Agar o‘yinchi maydonga kirsa
            if (inside9) {
                ksc9.current!.style.display = "flex"; // "E" belgisi chiqadi
            } else {
                setTimeout(() => {
                    shk4.current!.style.display = "none"
                    ksc9.current!.style.display = "none"; // maydon tark etilsa yashirilsin
                }, 500);
            }

            if (inside9 && keys["e"]) {

                if (lock2.current === 1) {
                    setTask("Shikafni kalitini top")
                }

                else if (shko4.current === 1) {
                    shk4.current!.style.display = "flex";
                    setTask("Boltani olda va shikafni berkitib turgan taxtalarni sindir")
                    setTimeout(() => key_g_3.current!.style.display = "none", 100);
                    setTimeout(() => shko4.current = 2, 500);
                }

                else if (shko4.current === 2) {
                    shk4.current!.style.display = "none";
                    setTimeout(() => shko4.current = 1, 500);
                }
            }

            const inside10 =
                A.left < mdn_7.right &&
                A.right > mdn_7.left &&
                A.top < mdn_7.bottom &&
                A.bottom > mdn_7.top;

            // Agar o‘yinchi maydonga kirsa
            if (inside10) {
                ksc10.current!.style.display = "flex"; // "E" belgisi chiqadi
            } else {
                setTimeout(() => {
                    shk5.current!.style.display = "none"
                    ksc10.current!.style.display = "none"; // maydon tark etilsa yashirilsin
                }, 500);
            }

            if (inside10 && keys["e"] && shko5.current === 1) {
                shk5.current!.style.display = "flex"

                if (scrm3.current === 1) {
                    KSHK2.current!.style.display = "block";

                    setTimeout(() => {
                        KSHK2.current!.style.display = "none"
                    }, 350)

                    if (kshkAudio.current) {
                        kshkAudio.current.currentTime = 0; // boshidan
                        kshkAudio.current.play();
                    }

                    setTimeout(() => {
                        scrm3.current = 2
                    }, 100)
                }

                setTimeout(() => {
                    shko5.current = 2
                }, 500)
            } else if (inside10 && keys["e"] && shko5.current === 2) {
                shk5.current!.style.display = "none"
                setTimeout(() => {
                    shko5.current = 1
                }, 500)
            }

            const inside11 =
                A.left < mdn_8.right &&
                A.right > mdn_8.left &&
                A.top < mdn_8.bottom &&
                A.bottom > mdn_8.top;

            // Agar o‘yinchi maydonga kirsa
            if (inside11) {
                ksc11.current!.style.display = "flex"; // "E" belgisi chiqadi
            } else {
                setTimeout(() => {
                    hti3.current!.style.display = "none"
                    ksc11.current!.style.display = "none"; // maydon tark etilsa yashirilsin
                }, 500);
            }

            if (inside11 && keys["e"] && htai3.current === 1) {
                hti3.current!.style.display = "flex"
                setTimeout(() => {
                    htai3.current = 2
                }, 500)
            } else if (inside11 && keys["e"] && htai3.current === 2) {
                hti3.current!.style.display = "none"
                setTimeout(() => {
                    htai3.current = 1
                }, 500)
            }

            const inside12 =
                A.left < mdn_9.right &&
                A.right > mdn_9.left &&
                A.top < mdn_9.bottom &&
                A.bottom > mdn_9.top;

            // Agar o‘yinchi maydonga kirsa
            if (inside12) {
                ksc12.current!.style.display = "flex"; // "E" belgisi chiqadi
            } else {
                setTimeout(() => {
                    hti4.current!.style.display = "none"
                    ksc12.current!.style.display = "none"; // maydon tark etilsa yashirilsin
                }, 500);
            }

            if (inside12 && keys["e"] && htai4.current === 1) {
                hti4.current!.style.display = "flex"
                setTimeout(() => {
                    htai4.current = 2
                }, 500)
            } else if (inside12 && keys["e"] && htai4.current === 2) {
                hti4.current!.style.display = "none"
                setTimeout(() => {
                    htai4.current = 1
                }, 500)
            }

            // E tugmasi bilan ochish/yopish

            if (Task === "Atrofni o'rgan" || Task === "Kalit top" && lock.current === 2) {
                setTask("Keyingi honani och")
            }

            if (inside2 && keys["e"]) {
                if (lock.current === 1) {
                    setTask("Kalit top")
                }
                if (trx3.current === 1 && lock.current === 2) {
                    barier_4.current!.style.height = "36%"; // eshik3 ochiladi
                    trx3.current = 2;
                    eshik3.current!.style.transform = "rotate(-90deg)";
                    eshik3.current!.style.marginTop = "234px";
                    eshik3.current!.style.marginLeft = "2332px";

                    setTask("Yangi honani o'rgan")

                    setTimeout(() => {
                        key_g_1.current!.style.display = "none"
                    }, 100)
                } else if (trx3.current === 2) {
                    barier_4.current!.style.height = "56%"; // eshik3 yopiladi
                    trx3.current = 1;
                    eshik3.current!.style.transform = "rotate(0deg)";
                    eshik3.current!.style.marginTop = "292px";
                    eshik3.current!.style.marginLeft = "2279px";
                }

                // E tugmani birdaniga o'chiramiz
                keys["e"] = false;
            }


            if (inside && keys["e"]) {
                if (trx.current === 1) {
                    barier_9.current!.style.display = "none";   // eshik ochiladi
                    trx.current = 2;
                    eshik.current!.style.transform = "rotate(-90deg)"
                    eshik.current!.style.marginTop = "234px"
                    eshik.current!.style.marginLeft = "1031px"
                    setTimeout(() => {
                        key_g_2.current!.style.display = "none"
                    }, 100)
                }
                else if (trx.current === 2) {
                    barier_9.current!.style.display = "flex";   // eshik yopiladi
                    trx.current = 1;
                    eshik.current!.style.transform = "rotate(0deg)"
                    eshik.current!.style.marginTop = "292px"
                    eshik.current!.style.marginLeft = "979px"
                }

                // E tugmani birdaniga o'chiramiz — eng sodda yechim
                keys["e"] = false;

                if (trx2.current === 1) {
                    barier_9.current!.style.display = "none";   // eshik ochiladi
                    trx2.current = 2;
                    eshik.current!.style.transform = "rotate(-90deg)"
                    eshik.current!.style.marginTop = "234px"
                    eshik.current!.style.marginLeft = "1031px"
                }
                else if (trx2.current === 2) {
                    barier_9.current!.style.display = "flex";   // eshik yopiladi
                    trx2.current = 1;
                    eshik.current!.style.transform = "rotate(0deg)"
                    eshik.current!.style.marginTop = "292px"
                    eshik.current!.style.marginLeft = "979px"
                }

                // E tugmani birdaniga o'chiramiz — eng sodda yechim
                keys["e"] = false;
            } else {
                setTimeout(() => {
                    ksc.current!.style.display = "none"
                }, 500)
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
            if (btag.current === 2 && keys["v"]) {
                blta.current!.style.transform = "rotate(-60deg)"
                blta.current!.style.marginTop = "0px"
                blta.current!.style.marginLeft = "-35px"

                setTimeout(() => {
                    blta.current!.style.transform = "rotate(20deg)"
                    blta.current!.style.marginTop = "-10px"
                    blta.current!.style.marginLeft = "7px"
                }, 100)

                const Ar = Bolta_g.current!.getBoundingClientRect();
                const Br = Pjra.current!.getBoundingClientRect();
                const P = black_player.current!.getBoundingClientRect();

                const zarb =
                    Ar.left < Br.right &&
                    Ar.right > Br.left &&
                    Ar.top < Br.bottom &&
                    Ar.bottom > Br.top;

                if (zarb) {
                    pjh();
                    console.log(pjrah)
                }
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
            } else if (isColliding(player, barrier_4_2)) {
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
            } else if (isColliding(player, barrier_9_el)) {
                player.style.marginLeft = bckx.current + "px";
                player.style.marginTop = bcky.current + "px";
            } else if (isColliding(player, shkf)) {
                player.style.marginLeft = bckx.current + "px";
                player.style.marginTop = bcky.current + "px";
            } else if (isColliding(player, shkf2)) {
                player.style.marginLeft = bckx.current + "px";
                player.style.marginTop = bcky.current + "px";
            } else if (isColliding(player, hta)) {
                player.style.marginLeft = bckx.current + "px";
                player.style.marginTop = bcky.current + "px";
            } else if (isColliding(player, hta2)) {
                player.style.marginLeft = bckx.current + "px";
                player.style.marginTop = bcky.current + "px";
            } else if (isColliding(player, hta3)) {
                player.style.marginLeft = bckx.current + "px";
                player.style.marginTop = bcky.current + "px";
            } else if (isColliding(player, hta4)) {
                player.style.marginLeft = bckx.current + "px";
                player.style.marginTop = bcky.current + "px";
            } else if (isColliding(player, shkf3)) {
                player.style.marginLeft = bckx.current + "px";
                player.style.marginTop = bcky.current + "px";
            } else if (isColliding(player, shkf4)) {
                player.style.marginLeft = bckx.current + "px";
                player.style.marginTop = bcky.current + "px";
            } else if (isColliding(player, shkf5)) {
                player.style.marginLeft = bckx.current + "px";
                player.style.marginTop = bcky.current + "px";
            } else if (isColliding(player, barrier_10_el)) {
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
        function updateMargin() {
            if (!barier_4.current) return; // element borligini tekshirish
            if (window.innerHeight === screen.height) {
                barier_4.current.style.marginTop = "-30px"; // fullscreen
            } else {
                barier_4.current.style.marginTop = "0px";  // normal
            }
        }

        // F11 yoki oynaning o'lchami o'zgarganda
        window.addEventListener("resize", updateMargin);

        // komponent yuklanganda ishga tushishi

        function updateMargin2() {
            if (!Mtr.current) return; // element borligini tekshirish
            if (window.innerHeight === screen.height) {
                Mtr.current.style.height = "50%" // fullscreen
                Mtr.current.style.marginTop = "-110px" // fullscreen
            } else {
                Mtr.current.style.marginTop = "60%";  // normal
                Mtr.current.style.marginTop = "-110px" // fullscreen
            }
        }

        // F11 yoki oynaning o'lchami o'zgarganda
        window.addEventListener("resize", updateMargin2);

        // komponent yuklanganda ishga tushishi
        updateMargin();
        updateMargin2();

        return () => {
            window.removeEventListener("resize", updateMargin);
            window.removeEventListener("resize", updateMargin2);
        };
    }, []);

    const click = () => {
        key_1.current!.style.display = "none"
        setTimeout(() => {
            key_g_1.current!.style.display = "flex"
            lock.current = 2
        }, 100)
    }

    const click2 = () => {
        key_2.current!.style.display = "none"
        setTimeout(() => {
            key_g_2.current!.style.display = "flex"
            maydon.current!.style.display = "flex"
            Ext.current!.style.display = "flex"
        }, 100)
    }

    const click3 = () => {
        key_3.current!.style.display = "none"
        setTimeout(() => {
            key_g_3.current!.style.display = "flex"
            lock2.current = 2
        }, 100)
    }

    const click4 = () => {
        Bolta.current!.style.display = "none"
        setTimeout(() => {
            Bolta_g.current!.style.display = "flex"
            btag.current = 2
        }, 100)
    }

    const click5 = () => {
        setTime(500)
        load.current!.style.display = "none"
    }

    useEffect(() => {
        const A = black_player.current!.getBoundingClientRect();
        const B = maydons.current!.getBoundingClientRect();

        const tek =
            A.left < B.right &&
            A.right > B.left &&
            A.top < B.bottom &&
            A.bottom > B.top;

        if (tek && scrm.current === 1) {

            // FAKAT BIR MARTA
            scrm.current = 2;

            ghost_1.current!.style.display = "flex";

            console.log("ghost chiqdi");

            setTimeout(() => {
                ghost_1.current!.style.display = "none";
            }, 1000);
        }

        const player = black_player.current!;
        const Mt = Mtrn.current!.getBoundingClientRect();
        const MTR = Mtr.current!.getBoundingClientRect();

        const Mtrt =
            A.left < Mt.right &&
            A.right > Mt.left &&
            A.top < Mt.bottom &&
            A.bottom > Mt.top;

        if (Mtrt) {
            Mtr.current!.style.display = "flex"
            Mtr.current!.style.animation = "30s Monster"

            setTimeout(() => {
                Mtr.current!.style.display = "none"
            }, 30000)
        }

        const MP =
            A.left < MTR.right &&
            A.right > MTR.left &&
            A.top < MTR.bottom &&
            A.bottom > MTR.top;

        if (MP) {
            BlueplayerW.current!.style.display = "flex"
            setTimeout(() => {
                black_player.current!.style.display = "none"
            }, 500)
        }
    }, []);


    return (
        <>
            <h1 className="Tshp">{Task}</h1>
            <div ref={bdy} className="bdy">
                <div ref={Ext} className="Exist">
                    <h1>Exit</h1>
                </div>
                <div ref={ghost_1} className="gst">
                    <Image className="ghost" src={"/ghost_img.png"} alt="Error" width={1000} height={1000} />
                </div>
                <div ref={KSHK1} className="KSHK">
                    <Image className="kshk" src={"/kurshapalak.svg"} alt="" width={1000} height={1000} />
                </div>
                <div className="con-1">
                    <div ref={shk1} className="shki_1">
                        <Image src={"/shkfic.png"} alt="Error" width={5500} height={5500} />
                    </div>
                    <div ref={shk2} className="shki_2">
                        <div ref={key_1} onClick={click} className="key_1">
                            <Image src={"/key_1.svg"} alt="Error" width={50} height={50} />
                        </div>
                        <Image src={"/shkfic.png"} alt="Error" width={5500} height={5500} />
                    </div>
                    <div ref={shk3} className="shki_3">
                        <div ref={key_2} onClick={click2} className="key_2">
                            <Image src={"/key_2.svg"} alt="Error" width={50} height={50} />
                        </div>
                        <Image src={"/shkfic.png"} alt="Error" width={5500} height={5500} />
                    </div>
                    <div ref={shk4} className="shki_4">
                        <div ref={Bolta} onClick={click4} className="Bolta">
                            <Image src={"/Bolta.svg"} alt="Error" width={50} height={50} />
                        </div>
                        <Image src={"/shkfic.png"} alt="Error" width={5500} height={5500} />
                    </div>
                    <div ref={shk5} className="shki_5">
                        <div ref={KSHK2} className="KSHK2">
                            <Image className="kshk" src={"/kurshapalak.svg"} alt="" width={1000} height={1000} />
                        </div>
                        <Image src={"/shkfic.png"} alt="Error" width={5500} height={5500} />
                    </div>

                    <div ref={hti1} className="hti1">
                        <Image src={"/htauti.svg"} alt="Error" width={5500} height={5500} />
                    </div>
                    <div ref={hti2} className="hti2">
                        <Image src={"/htauti.svg"} alt="Error" width={5500} height={5500} />
                    </div>
                    <div ref={hti3} className="hti3">
                        <Image src="/htauti.svg" alt="Error" width={1000} height={1000} />
                        <div ref={key_3} onClick={click3} className="key_3">
                            <Image src="/key_3.svg" alt="Error" width={50} height={50} />
                        </div>
                    </div>

                    <div ref={hti4} className="hti4">
                        <Image src={"/htauti.svg"} alt="Error" width={5500} height={5500} />
                    </div>

                    <div ref={maydonl} className="maydonl"></div>
                    <div ref={maydonr} className="maydonr"></div>
                    <div ref={maydonl2} className="maydonl2"></div>
                    <div ref={maydonr2} className="maydonr2"></div>
                    <div ref={gsm} className="ghost_sound_maydon"></div>
                    <div className="night"></div>
                    <div ref={load} className="load">
                        <h1>{loading}</h1>
                        <button onClick={click5} className="btn_4">Skip</button>
                    </div>
                    <div ref={Mexit} className="Mexit">
                        Exit
                    </div>
                    <div ref={BlackplayerW} className="BlackplayerW">
                        <h1>
                            Siz tirik qoldingiz <br />
                            Yaxshi <br /> tuganlanish
                        </h1>
                        <Link href={"/horror-game"}>
                            <button>Back</button>
                        </Link>
                    </div>
                    <div ref={BlueplayerW} className="BlueplayerW2">
                        <h1>
                            Siz o'ldingiz <br />
                            Yomon <br /> tugalanish
                        </h1>
                        <Link href={"/horror-game"}>
                            <button>Back</button>
                        </Link>
                    </div>
                    <div ref={barier_6} className="barier-6"></div>
                    <div ref={barier_7} className="barier-7"></div>
                    <div ref={barier_8} className="barier-8"></div>
                    <div className="bc">
                        <div ref={barier_9} className="barier-9"></div>
                    </div>
                    <div ref={barier_10} className="barier-10"></div>

                    <Image
                        className="BIMG"
                        src={"/Background-1.png"}
                        alt="Error"
                        width={1000}
                        height={1000}
                    />
                    <Image
                        className="BIMG2"
                        src={"/Background-1.png"}
                        alt="Error"
                        width={1000}
                        height={1000}
                    />
                    <Image
                        className="BIMG3"
                        src={"/Background-1.png"}
                        alt="Error"
                        width={1000}
                        height={1000}
                    />
                    <Image
                        className="BIMG4"
                        src={"/Background-1.png"}
                        alt="Error"
                        width={1000}
                        height={1000}
                    />
                    <div ref={Mtr} className="Black_monster">
                        <Image src={"/black_monster.svg"} alt="Error" width={100} height={100} />
                    </div>
                    <div ref={Mtrn} className="Mtr_maydon"></div>
                    <div className="player">
                        <div ref={black_player} className="black-player">
                            <div ref={Bolta_g} className="Bolta_g">
                                <Image ref={blta} src={"/Bolta.svg"} alt="Error" width={50} height={50} />
                            </div>
                            <div ref={key_g_1} className="key_g_1">
                                <Image src={"/key_1.svg"} alt="Error" width={50} height={50} />
                            </div>
                            <div ref={key_g_2} className="key_g_2">
                                <Image src={"/key_2.svg"} alt="Error" width={50} height={50} />
                            </div>
                            <div ref={key_g_3} className="key_g_3">
                                <Image src={"/key_3.svg"} alt="Error" width={50} height={50} />
                            </div>
                            <Image
                                ref={black_player_img}
                                className="img"
                                src={"/drawing1.svg"}
                                alt="Error"
                                width={5}
                                height={5}
                            />
                        </div>
                    </div>
                    <div ref={maydon} className="maydon2"></div>
                    <div ref={maydons} className="maydons"></div>
                    <div className="House">
                        <div ref={shikaf} className="shikaf">
                            <div ref={mdn1} className="mdn"></div>
                            <div ref={ksc4} className="ksc4">
                                <h1>E</h1>
                                <div className="belgi"></div>
                            </div>
                            <Image src={"/shikaf.svg"} alt="Error" width={50} height={50} />
                        </div>
                        <div ref={shikaf2} className="shikaf2">
                            <div ref={mdn2} className="mdn"></div>
                            <div ref={ksc5} className="ksc5">
                                <h1>E</h1>
                                <div className="belgi"></div>
                            </div>
                            <Image src={"/shikaf.svg"} alt="Error" width={50} height={50} />
                        </div>
                        <div ref={hontaxta} className="hontaxta">
                            <div ref={mdn3} className="mdn"></div>
                            <div ref={ksc6} className="ksc6">
                                <h1>E</h1>
                                <div className="belgi"></div>
                            </div>
                            <Image src={"/hontaxta.svg"} alt="Error" width={50} height={50} />
                        </div>
                        <div ref={hontaxta2} className="hontaxta2">
                            <div ref={mdn4} className="mdn"></div>
                            <div ref={ksc7} className="ksc7">
                                <h1>E</h1>
                                <div className="belgi"></div>
                            </div>
                            <Image src={"/hontaxta.svg"} alt="Error" width={50} height={50} />
                        </div>
                        <div ref={shikaf3} className="shikaf3">
                            <div ref={Pjra} className="Panjara">
                                <Image src={"/Panjara.svg"} alt="Error" width={50} height={50} />
                            </div>
                            <div ref={mdn5} className="mdn"></div>
                            <div ref={ksc8} className="ksc8">
                                <h1>E</h1>
                                <div className="belgi"></div>
                            </div>
                            <Image src={"/shikaf-musr.svg"} alt="Error" width={50} height={50} />
                        </div>
                        <div ref={shikaf4} className="shikaf4">
                            <div ref={mdn6} className="mdn"></div>
                            <div ref={ksc9} className="ksc9">
                                <h1>E</h1>
                                <div className="belgi"></div>
                            </div>
                            <Image src={"/shikaf.svg"} alt="Error" width={50} height={50} />
                        </div>
                        <div ref={shikaf5} className="shikaf5">
                            <div ref={mdn7} className="mdn"></div>
                            <div ref={ksc10} className="ksc10">
                                <h1>E</h1>
                                <div className="belgi"></div>
                            </div>
                            <Image src={"/shikaf.svg"} alt="Error" width={50} height={50} />
                        </div>
                        <div ref={hontaxta3} className="hontaxta3">
                            <div ref={mdn8} className="mdn"></div>
                            <div ref={ksc11} className="ksc11">
                                <h1>E</h1>
                                <div className="belgi"></div>
                            </div>
                            <Image src={"/hontaxta.svg"} alt="Error" width={50} height={50} />
                        </div>
                        <div ref={hontaxta4} className="hontaxta4">
                            <div ref={mdn9} className="mdn"></div>
                            <div ref={ksc12} className="ksc12">
                                <h1>E</h1>
                                <div className="belgi"></div>
                            </div>
                            <Image src={"/hontaxta.svg"} alt="Error" width={50} height={50} />
                        </div>
                        <Image ref={eshik} className="eshik" src={"/eshik.png"} alt="Error" width={50} height={50} />
                        <div ref={ksc} className="ksc">
                            <h1>E</h1>
                            <div className="belgi"></div>
                        </div>
                        <div ref={maydon3} className="maydon3"></div>
                        <Image ref={eshik3} className="eshik3" src={"/eshik.png"} alt="Error" width={50} height={50} />
                        <div ref={ksc3} className="ksc3">
                            <h1>E</h1>
                            <div className="belgi3"></div>
                        </div>
                        <Image
                            className="Pol"
                            src={"/Pol.png"}
                            alt="Error"
                            width={500}
                            height={500}
                        />
                        <Image
                            className="Pol2"
                            src={"/Pol.png"}
                            alt="Error"
                            width={500}
                            height={500}
                        />
                        <div ref={barier} className="barier"></div>
                        <div ref={barier_2} className="barier-2"></div>
                        <div ref={barier_3} className="barier-3"></div>
                        <div ref={barier_4} className="barier-4-m"></div>
                        <div ref={barier_4_2} className="barier-4-m2"></div>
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
                        <div className="Rright">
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
                        <div className="Rright2">
                            <Image src={"/rock.png"} alt="Error" width={50} height={50} />
                            <Image src={"/rock.png"} alt="Error" width={50} height={50} />
                            <Image src={"/rock.png"} alt="Error" width={50} height={50} />
                            <Image src={"/rock.png"} alt="Error" width={50} height={50} />
                            <Image src={"/rock.png"} alt="Error" width={50} height={50} />
                            <Image src={"/rock.png"} alt="Error" width={150} height={150} />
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
                            <Image src={"/rock.png"} alt="Error" width={50} height={50} />
                            <Image src={"/rock.png"} alt="Error" width={50} height={50} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default HorrorGame;
