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
    eyebrow: "Jahan se humari story shuru hui",
    title: "Gauri, yaad hai humari shuruaat?",
    body: "7 December 2025 ko tumne Shaadi.com par register kiya tha. Tab mujhe bilkul andaza nahi tha ki tumhara woh ek decision humari itni pyaari story ki shuruaat ban jayega, Gauri.",
    detail: "Mujhe kya pata tha ki tumhara Shaadi.com par register karna ek din hum dono ko itna kareeb le aayega. ❤️",
    symbol: "✉",
    mood: "intro",
  },
  {
    date: "08 — 09 DECEMBER 2025",
    eyebrow: "Ek hello… aur phir lambi baatein",
    title: "Aur phir humari baatein ruk hi nahi rahi thi.",
    body: "8 December ko maine tumhe Shaadi.com par hello bheja tha, lekin tumhare paas premium nahi tha, isliye tum mera message dekh nahi paayi. 9 December ko tumne premium liya aur mera hello dekha. Phir raat 10:30 baje humari pehli continuous conversation shuru hui… aur pata hi nahi chala kab 12:50 baj gaye!",
    detail: "Lagbhag 2.5 ghante tak hum baatein karte rahe, dher saare happiness emojis ke saath. 😅 Aaj bhi sochta hoon toh smile aa jaati hai ki pehli hi conversation itni achhi hui thi. ❤️",
    symbol: "☾",
    mood: "night",
  },
  {
    date: "10 — 12 DECEMBER 2025",
    eyebrow: "Tum tak pahunchne ka ek aur raasta",
    title: "Maine tumse connect hone ka ek aur tareeka dhoond liya.",
    body: "Yaad hai Gauri? Maine mummy ki Instagram ID se tumhe request bheji thi. Pehli baar tumne accept nahi ki, toh 11 December ko dobara bheji. Aur finally 12 December ko tumne request accept kar li!",
    detail: "Tumhari request accept hote hi mujhe kitni khushi hui thi! Ab tumse baat karne ka ek aur raasta mil gaya tha. ❤️",
    symbol: "♡",
    mood: "rose",
  },
  {
    date: "08 JANUARY 2026",
    eyebrow: "Tumhara birthday, meri pehli wish",
    title: "Tumhara birthday… aur tumhe meri pehli birthday wish.",
    body: "8 January ko pehli baar mujhe tumhe birthday wish karne ka mauka mila.",
    detail: "Pata nahi meri wish se tum kitna smile ki hogi, par tumhare special day ka hissa bankar mujhe bahut achha laga tha. 🙈❤️",
    symbol: "✧",
    mood: "birthday",
  },
  {
    date: "09 JANUARY 2026",
    eyebrow: "Chats se real-life memories tak",
    title: "Pehli baar tumse saamne mulaqat.",
    body: "9 January ko hum finally pehli baar mile. Rakhi di bhi saath thi. Itni saari chats ke baad, Gauri, finally tum mere saamne thi.",
    detail: "Us din tum sirf phone par ek naam ya chat nahi thi… tum mere saamne thi. Humari story ab screen se nikal kar real life mein aa gayi thi. ❤️",
    symbol: "✿",
    mood: "rose",
  },
  {
    date: "11 — 18 JANUARY 2026",
    eyebrow: "Dil ki baat kehne ka din",
    title: "Jab maine tumse apne dil ki baat kahi.",
    body: "11 January ko maine tumhe message kiya tha: “I am interested. Aap family mein bata dijiye.” 16 January ko tumhari family — Tauji, Mama, Bhaiya aur Jiju — mere ghar aayi thi. Phir 18 January ko tumne aur tumhari family ne mere parents ko haan keh di aur unse baat aage badhane ko kaha.",
    detail: "Gauri, us waqt shayad hum dono ko ehsaas ho raha tha ki humari chhoti si story ab ek naye aur beautiful mod par aa gayi hai. ❤️",
    symbol: "♡",
    mood: "warm",
  },
  {
    date: "26 — 28 JANUARY 2026",
    eyebrow: "Humare rishte ki pehli celebration",
    title: "Aur phir aa gaya humara roka. ❤️",
    body: "26 January ko meri family tumhe dekhne aayi thi aur sabne haan keh di. Sweets exchange hui aur dono families mein khushi ka mahaul tha. Phir 28 January ko humara roka ho gaya!",
    detail: "Humara first couple dance, woh first rose bouquet jo maine tumhe diya tha, aur woh beautiful Radha-Krishna ki murti jo tumne mujhe gift ki thi… sab yaad hai mujhe. Gauri, tumhara diya hua woh gift aaj bhi mere liye bahut special hai. ❤️",
    symbol: "❋",
    mood: "gold",
  },
  {
    date: "07 FEBRUARY 2026",
    eyebrow: "Flowers, Bikanervala aur humari first drive",
    title: "Main tumhare office aaya tha flowers lekar.",
    body: "7 February ko humne ek dusre ko rose bouquets gift kiye the. Main tumhare office ke doorstep par aaya, phir tumhe Bikanervala lekar gaya. Us din humari first drive hui aur maine tumhe pehli baar chowki par drop kiya tha.",
    detail: "Ek dusre ko flowers dena, Bikanervala jaana aur humari first drive… Gauri, tumhare saath woh din spend karke mujhe bahut achha laga tha. 🙈❤️",
    symbol: "❀",
    mood: "rose",
  },
  {
    date: "09 FEBRUARY 2026",
    eyebrow: "Jis din office bunk kar liya",
    title: "Poha lene aaya tha… aur kitni saari first memories ban gayi. ❤️",
    body: "Tumne mere liye poha banaya tha aur main woh lene aaya tha. Lekin phir humne office bunk kar diya aur seedhe EOD Masti Zone pahunch gaye! Plan kuch aur tha, par din kuch aur hi special ban gaya.",
    detail: "Us din humari kitni saari firsts hui — first kiss, first chocolate, first hug aur first smooch. Gauri, 9 February main kabhi nahi bhool sakta. ❤️",
    symbol: "♥",
    mood: "blush",
  },
  {
    date: "14 FEBRUARY 2026",
    eyebrow: "Humara pehla Valentine's Day",
    title: "Valentine's Day par poora din saath.",
    body: "14 February ko main tumhe pick karne Pilkhuwa aaya tha. Humne pehli baar saath mein Mumma ke haath ki tahari khai, aur maine laddoo bhi khaya. Maine tumhe gifts aur dresses diye, aur tumne pehli baar meri pasand ki dress pehni. Gauri, tumhe us dress mein dekhkar main bahut khush hua tha.",
    detail: "Phir Shipra Mall, Ayushi di ka tower aur humari long drive. Hum 8 baje tak saath the. Humara first Valentine's Day tha… sach kahun toh main woh din tumhare saath dobara jeena chahta hoon. ❤️😘",
    symbol: "♡",
    mood: "valentine",
  },
  {
    date: "15 FEBRUARY 2026",
    eyebrow: "Saath mein pehli baar Mahashivratri",
    title: "Humari pehli Mahashivratri.",
    body: "15 February ko hum Mahashivratri par Sabli Mahadev gaye the. Couple ke roop mein humara pehla pujan tha. Dhoti, chundri aur rudraksha mala… sab kuch kitna special lag raha tha. Tumhare saath Bhagwan ke saamne prarthana karna mere liye bahut special tha.",
    detail: "Us din maine tumhe bangles gift ki thi. Gauri, tumhare saath woh din mere liye blessings aur pyaari memories se bhara hua hai. ❤️🥹",
    symbol: "ॐ",
    mood: "shivratri",
  },
  {
    date: "16 FEBRUARY 2026",
    eyebrow: "Tumhare haathon ki mithaas",
    title: "Moong dal halwa aur besan laddoo.",
    body: "16 February ko shaam lagbhag 7:30 baje main tumhare haath ka bana moong dal halwa aur besan laddoo lene aaya tha.",
    detail: "Aur Mumma ne pehli baar tumhare haath se bani koi cheez taste ki thi. Chhoti si baat thi, Gauri, lekin mere liye bahut special thi. ❤️🙈 Bas aise hi tumhare saath hazaaron aur memories banani hain. Humari story yahin khatam nahi hoti… asli kahani toh ab shuru hui hai. ❤️",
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
          <span className="private-note"><span /> humari chhoti si duniya</span>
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
            <p className="eyebrow">EK CHHOTI SI JOURNAL · SIRF TUMHARE LIYE</p>
            <h1>Tumhare liye,<br /><em>meri Gauri.</em></h1>
            <p className="cover-copy">Yahan tak laane wala har chhota sa moment<br className="desktop-break" /> humari story mein hamesha rahega.</p>
            <div className="cover-names">Shivam <span>♥</span> Gauri</div>
            <p className="cover-signature">mere dil se, tumhare liye</p>
            <button className="begin-button" onClick={next}>Chalo, apni yaadein phir se jeete hain <ArrowRight size={16} /></button>
            <p className="cover-foot">DECEMBER 2025 — FEBRUARY 2026</p>
            <div className="sparkle sparkle-one">✦</div><div className="sparkle sparkle-two">✧</div><div className="sparkle sparkle-three">✦</div>
          </motion.section>
        ) : (
          <motion.section className={`scene scene-${current?.mood}`} key={index} initial={{ opacity: 0, x: 34, rotateY: -4 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} exit={{ opacity: 0, x: -24, rotateY: 3 }} transition={{ duration: .48, ease: [0.22, 1, 0.36, 1] }}>
            <div className="scene-topline"><span>OUR LITTLE JOURNAL · PAGE {String(index + 1).padStart(2, "0")}</span><span>{current?.date}</span></div>
            <div className="scene-art" aria-hidden="true">
              <div className="art-halo" />
              <div className="art-symbol">{current?.symbol}</div>
              <span className="art-index">MEMORY No. {String(index + 1).padStart(2, "0")}</span>
              <span className="art-flower art-flower-left">✿</span><span className="art-flower art-flower-right">❀</span>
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
              <button className="back-button" onClick={previous}><ArrowLeft size={16} /> Pichhla page</button>
              <div className="progress-wrap"><div className="progress-track"><span style={{ width: `${progress}%` }} /></div><span>{index + 1} / {scenes.length}</span></div>
              <button className="next-button" onClick={next} disabled={index === scenes.length - 1}>{index === scenes.length - 1 ? "More memories await" : <>Agla page <ArrowRight size={16} /></>}</button>
            </div>
            <button className="contents-button" onClick={() => setShowContents((v) => !v)}><Sparkles size={14} /> Yaadon ka index</button>
            {showContents && <div className="contents-panel"><div className="contents-head">Humari yaadon ka safar <button onClick={() => setShowContents(false)}>×</button></div>{scenes.map((scene, i) => <button key={scene.date} className={i === index ? "contents-active" : ""} onClick={() => { setIndex(i); setShowContents(false); }}><span>{String(i + 1).padStart(2, "0")}</span>{scene.title}</button>)}</div>}
          </motion.section>
        )}
      </AnimatePresence>
      <footer className="footer"><span>HAR MEMORY MEIN BASA HAI MERA PYAAR</span><span>♥</span></footer>
    </main>
  );
}