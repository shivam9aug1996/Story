"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart, Sparkles, Volume2, VolumeX } from "lucide-react";

type Scene = {
  date: string;
  eyebrow: string;
  title: string;
  body: string;
  detail: string;
  symbol: string;
  mood: string;
};

const scenes: Scene[] = [
  {
    date: "07 DECEMBER 2025",
    eyebrow: "The first little beginning",
    title: "Gauri, this is where it all began.",
    body: "Gauri, on 7 December 2025, I registered on Shaadi.com. I had no idea then that this one small step would eventually bring you into my life.",
    detail: "If only I knew that day what a beautiful story was waiting for me. ❤️",
    symbol: "✉",
    mood: "intro",
  },
  {
    date: "08 — 09 DECEMBER 2025",
    eyebrow: "A message, then a conversation",
    title: "And then, we just kept talking.",
    body: "You had sent me a hello on the 8th, but I couldn’t see it because I didn’t have premium. The next day, I got premium and finally saw your message. We started talking at 10:30 at night… and Gauri, we kept talking till 12:50 AM!",
    detail: "I still smile thinking about that first conversation. It felt like we already had so much to tell each other. 😅❤️",
    symbol: "☾",
    mood: "night",
  },
  {
    date: "10 — 12 DECEMBER 2025",
    eyebrow: "Finding another way",
    title: "I found another way to reach you.",
    body: "Remember, Gauri? I sent you an Instagram request from my mother’s ID. You didn’t accept it at first, so I sent it again on the 11th. And finally, on the 12th, you accepted it.",
    detail: "That little “accepted” made me happy. One more way to be a part of your day. ❤️",
    symbol: "♡",
    mood: "rose",
  },
  {
    date: "08 JANUARY 2026",
    eyebrow: "A birthday to remember",
    title: "Your birthday, and my first wish to you.",
    body: "On 8 January, I got to wish you happy birthday for the very first time.",
    detail: "I hope my wish brought even a little extra smile to your special day. 🙈❤️",
    symbol: "✧",
    mood: "birthday",
  },
  {
    date: "09 JANUARY 2026",
    eyebrow: "From messages to memories",
    title: "The first time I saw you in person.",
    body: "On 9 January, we finally met for the first time. Rakhi di was there too. After all those messages, I was finally meeting you face to face, Gauri.",
    detail: "That day, you became more than a name and a chat on my phone. You were right there in front of me. ❤️",
    symbol: "✿",
    mood: "rose",
  },
  {
    date: "11 — 18 JANUARY 2026",
    eyebrow: "A feeling becoming a decision",
    title: "The day I told you what was in my heart.",
    body: "On 11 January, I finally said it clearly: “I am interested. Aap family mein bata dijiye.” Our families met on the 16th. And on the 18th, we said yes to my parents and asked them to take things forward.",
    detail: "Gauri, that was when our little story started becoming a forever kind of story. ❤️",
    symbol: "♡",
    mood: "warm",
  },
  {
    date: "26 — 28 JANUARY 2026",
    eyebrow: "The promise",
    title: "And then came our roka. ❤️",
    body: "On 26 January, my family came to meet you, and we all said yes. There were sweets, smiles and so much happiness. Then, on 28 January, we got rokafied!",
    detail: "I still remember our first couple dance, the rose bouquet, and the Radha-Krishna idol I gave you. I want to keep every little detail of that day close to my heart. ❤️",
    symbol: "❋",
    mood: "gold",
  },
  {
    date: "07 FEBRUARY 2026",
    eyebrow: "A bouquet, a drive, a little more us",
    title: "I came to your office with flowers.",
    body: "On 7 February, I came to your office with a rose bouquet. Then we went to Bikanervala and had our first drive together. I also dropped you at the chowki for the first time.",
    detail: "A bouquet, Bikanervala and our first drive. Gauri, I loved getting to spend that day with you. 🙈❤️",
    symbol: "❀",
    mood: "rose",
  },
  {
    date: "09 FEBRUARY 2026",
    eyebrow: "The day we bunked",
    title: "Poha, plans… and our first kiss.",
    body: "I remember you making poha for me. I came to pick it up, but somehow we ended up bunking the office and going to EOD Masti Zone instead!",
    detail: "And that day gave us so many firsts — our first kiss, first chocolate, first hug and first smooch. How could I ever forget 9 February? ❤️",
    symbol: "♥",
    mood: "blush",
  },
  {
    date: "14 FEBRUARY 2026",
    eyebrow: "Our first Valentine's Day",
    title: "Together, till 8 PM.",
    body: "I came to Pilkhuwa to pick you up. We had Mumma’s tahari together for the first time, and I even ate the laddoo. I gave you gifts and dresses, and you wore a dress of my choice for the first time. That made me so happy, Gauri.",
    detail: "Then came Shipra Mall, Ayushi di’s tower and our long drive. We were together till 8 PM. Our very first Valentine’s Day — I wish I could relive it with you. ❤️😘",
    symbol: "♡",
    mood: "valentine",
  },
  {
    date: "15 FEBRUARY 2026",
    eyebrow: "A prayer, together",
    title: "Our first Mahashivratri.",
    body: "On 15 February, we went to Sabli Mahadev for Mahashivratri. Our first pujan as a couple. I still remember the dhoti, chundri and rudraksha mala — and how special it felt to pray together.",
    detail: "I gifted you bangles that day. Gauri, that memory will always feel wrapped in blessings to me. ❤️🥹",
    symbol: "ॐ",
    mood: "shivratri",
  },
  {
    date: "16 FEBRUARY 2026",
    eyebrow: "A little taste of home",
    title: "Moong dal halwa & besan laddoo.",
    body: "On 16 February, around 7:30 PM, I came to pick up the moong dal halwa and besan laddoo you had made.",
    detail: "And Mumma tasted something you had made for the very first time. It was such a small moment, Gauri, but it meant so much. ❤️🙈 And you know what? I hope we get to make a thousand more little memories like this. This isn't the end of our story — it's only the beginning. ❤️",
    symbol: "✧",
    mood: "warm",
  },
];

export default function Home() {
  const [index, setIndex] = useState(-1);
  const [soundOn, setSoundOn] = useState(false);
  const [showContents, setShowContents] = useState(false);
  const current = index >= 0 ? scenes[index] : null;
  const progress = useMemo(() => index < 0 ? 0 : ((index + 1) / scenes.length) * 100, [index]);

  const next = () => setIndex((value) => Math.min(scenes.length - 1, value + 1));
  const previous = () => setIndex((value) => Math.max(-1, value - 1));

  return (
    <main className="experience">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grain" />
      <header className="topbar">
        <a className="wordmark" href="#" onClick={(event) => { event.preventDefault(); setIndex(-1); }}>
          <span className="wordmark-heart">♥</span> a little more us
        </a>
        <div className="top-actions">
          <span className="private-note"><span /> our little corner</span>
          <button className="sound-button" onClick={() => setSoundOn((v) => !v)} aria-label={soundOn ? "Turn sound off" : "Turn sound on"}>
            {soundOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </button>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {index < 0 ? (
          <motion.section className="cover" key="cover" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: .55 }}>
            <div className="cover-orbit orbit-a" />
            <div className="cover-orbit orbit-b" />
            <motion.div className="cover-heart" animate={{ y: [0, -8, 0], scale: [1, 1.035, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
              <Heart fill="currentColor" strokeWidth={0} size={27} />
            </motion.div>
            <p className="eyebrow">FOR GAURI, WITH ALL MY LOVE</p>
            <h1>For you,<br /><em>my Gauri.</em></h1>
            <p className="cover-copy">Every little moment that brought us here<br className="desktop-break" /> deserves a place in our story.</p>
            <div className="cover-names">Shivam <span>♥</span> Gauri</div>
            <button className="begin-button" onClick={next}>Come, relive us <ArrowRight size={16} /></button>
            <p className="cover-foot">DECEMBER 2025 — FEBRUARY 2026</p>
            <div className="sparkle sparkle-one">✦</div><div className="sparkle sparkle-two">✧</div><div className="sparkle sparkle-three">✦</div>
          </motion.section>
        ) : (
          <motion.section className={`scene scene-${current?.mood}`} key={index} initial={{ opacity: 0, x: 34, rotateY: -4 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} exit={{ opacity: 0, x: -24, rotateY: 3 }} transition={{ duration: .48, ease: [0.22, 1, 0.36, 1] }}>
            <div className="scene-topline"><span>CHAPTER {String(index + 1).padStart(2, "0")}</span><span>{current?.date}</span></div>
            <div className="scene-art" aria-hidden="true">
              <div className="art-halo" />
              <div className="art-symbol">{current?.symbol}</div>
              {Array.from({ length: 9 }).map((_, i) => <i key={i} className={`scene-star star-${i + 1}`}>✦</i>)}
              {current?.mood === "shivratri" && <div className="temple-glow"><span>ॐ</span></div>}
              {current?.mood === "valentine" && <div className="valentine-orbit">♡</div>}
            </div>
            <div className="scene-copy">
              <p className="eyebrow">{current?.eyebrow}</p>
              <h2>{current?.title}</h2>
              <p className="scene-body">{current?.body}</p>
              <p className="scene-detail">{current?.detail}</p>
            </div>
            <div className="scene-bottom">
              <button className="back-button" onClick={previous}><ArrowLeft size={16} /> Back</button>
              <div className="progress-wrap"><div className="progress-track"><span style={{ width: `${progress}%` }} /></div><span>{index + 1} / {scenes.length}</span></div>
              <button className="next-button" onClick={next} disabled={index === scenes.length - 1}>{index === scenes.length - 1 ? "More memories await" : <>Next <ArrowRight size={16} /></>}</button>
            </div>
            <button className="contents-button" onClick={() => setShowContents((v) => !v)}><Sparkles size={14} /> Chapters</button>
            {showContents && <div className="contents-panel"><div className="contents-head">Our little timeline <button onClick={() => setShowContents(false)}>×</button></div>{scenes.map((scene, i) => <button key={scene.date} className={i === index ? "contents-active" : ""} onClick={() => { setIndex(i); setShowContents(false); }}><span>{String(i + 1).padStart(2, "0")}</span>{scene.title}</button>)}</div>}
          </motion.section>
        )}
      </AnimatePresence>
      <footer className="footer"><span>MADE WITH LOVE, ONE MEMORY AT A TIME</span><span>♥</span></footer>
    </main>
  );
}