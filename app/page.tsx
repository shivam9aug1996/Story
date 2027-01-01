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
    title: "A hello, waiting to happen.",
    body: "I registered on Shaadi.com. Little did I know that a new chapter had already started finding its way to me.",
    detail: "Some beginnings are so quiet, you only recognise their magic later.",
    symbol: "✉",
    mood: "intro",
  },
  {
    date: "08 — 09 DECEMBER 2025",
    eyebrow: "A message, then a conversation",
    title: "Two and a half hours… just like that.",
    body: "He had sent a hello, but I couldn't see it without premium. On the 9th, after I got premium, our first proper conversation began at 10:30 PM and went on till 12:50 AM.",
    detail: "So many happy emojis. So much to say. And neither of us wanted the conversation to end. 😅",
    symbol: "☾",
    mood: "night",
  },
  {
    date: "10 — 12 DECEMBER 2025",
    eyebrow: "Finding another way",
    title: "A request, sent twice.",
    body: "He sent me an Instagram request through his mother's ID. When I didn't accept it, he sent it again on the 11th. On the 12th, I finally accepted.",
    detail: "A tiny notification. A lovely new connection.",
    symbol: "♡",
    mood: "rose",
  },
  {
    date: "08 JANUARY 2026",
    eyebrow: "A birthday to remember",
    title: "His very first birthday wish.",
    body: "He wished me happy birthday for the very first time.",
    detail: "A little message that made the day feel even more special. 🙈❤️",
    symbol: "✧",
    mood: "birthday",
  },
  {
    date: "09 JANUARY 2026",
    eyebrow: "From messages to memories",
    title: "Our first meeting.",
    body: "We met for the very first time, with Rakhi di and him.",
    detail: "The first time our story stepped out of the screen and into real life.",
    symbol: "✿",
    mood: "rose",
  },
  {
    date: "11 — 18 JANUARY 2026",
    eyebrow: "A feeling becoming a decision",
    title: "“I am interested.”",
    body: "On the 11th, he messaged: “I am interested. Aap family mein bata dijiye.” Our families met on the 16th. On the 18th, we said yes to his parents and asked them to take things forward.",
    detail: "Two people, two families, one beautiful yes.",
    symbol: "♡",
    mood: "warm",
  },
  {
    date: "26 — 28 JANUARY 2026",
    eyebrow: "The promise",
    title: "Rokafied. ❤️",
    body: "His family came to see me on the 26th and said yes. Sweets were exchanged. On the 28th, we got rokafied.",
    detail: "Our first couple dance, his first rose bouquet, and the Radha-Krishna idol I gifted him. A day to keep close forever.",
    symbol: "❋",
    mood: "gold",
  },
  {
    date: "07 FEBRUARY 2026",
    eyebrow: "A bouquet, a drive, a little more us",
    title: "He came right to my office.",
    body: "He brought me a rose bouquet, took me to Bikanervala, and we went on our first drive together. He dropped me at the chowki for the first time.",
    detail: "A simple day that became one of our favourite firsts. 🙈❤️",
    symbol: "❀",
    mood: "rose",
  },
  {
    date: "09 FEBRUARY 2026",
    eyebrow: "The day we bunked",
    title: "Poha, plans… and our first kiss.",
    body: "I made poha and he came to pick it up. But instead, we bunked the office and went to EOD Masti Zone.",
    detail: "Our first kiss, first chocolate, first hug and first smooch. A day full of firsts. ❤️",
    symbol: "♥",
    mood: "blush",
  },
  {
    date: "14 FEBRUARY 2026",
    eyebrow: "Our first Valentine's Day",
    title: "Together, till 8 PM.",
    body: "He came to Pilkhuwa to pick me up. We had Mumma's tahari for the first time together, and he ate the laddoo too. He gifted me beautiful things and dresses. I wore a dress of his choice for the first time.",
    detail: "Shipra Mall, Ayushi di's home tower, and a long drive that stayed with us till 8 PM. ❤️😘",
    symbol: "♡",
    mood: "valentine",
  },
  {
    date: "15 FEBRUARY 2026",
    eyebrow: "A prayer, together",
    title: "Our first Mahashivratri.",
    body: "We celebrated Mahashivratri together at Sabli Mahadev. Our first pujan as a couple: dhoti, chundri, rudraksha mala and so much devotion.",
    detail: "He gifted me bangles that day. A memory wrapped in blessings. ❤️🥹",
    symbol: "ॐ",
    mood: "shivratri",
  },
  {
    date: "16 FEBRUARY 2026",
    eyebrow: "A little taste of home",
    title: "Moong dal halwa & besan laddoo.",
    body: "Around 7:30 PM, he came to take the moong dal halwa and besan laddoo I had made.",
    detail: "Mumma tasted something made by me for the first time. A small, sweet moment that meant a lot. ❤️🙈",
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
            <p className="eyebrow">A STORY WRITTEN IN LITTLE MOMENTS</p>
            <h1>It started with<br /><em>a hello.</em></h1>
            <p className="cover-copy">And somehow, every little moment after that<br className="desktop-break" /> became a favourite memory.</p>
            <div className="cover-names">Shivam <span>♥</span> Gauri</div>
            <button className="begin-button" onClick={next}>Open our story <ArrowRight size={16} /></button>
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
              <button className="next-button" onClick={next} disabled={index === scenes.length - 1}>{index === scenes.length - 1 ? "The end" : <>Next <ArrowRight size={16} /></>}</button>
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