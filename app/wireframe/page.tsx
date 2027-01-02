"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart, Monitor, MessageCircle, Instagram, Sparkles, CalendarDays, Coffee, Laptop, Mail, Smartphone, Flower2 } from "lucide-react";

const memories = [
  {
    date: "07 December 2025",
    title: "I registered on Shaadi.com",
    heading: "The beginning of our story…",
    story: "7 December 2025 ko maine Shaadi.com par register kiya tha. Tab nahi pata tha ki yeh chhota sa step mujhe meri zindagi ke sabse special person — tum, Gauri — tak le aayega.",
    note: "The first step towards each other ♡",
    icon: Laptop,
    symbol: "01",
    artLabel: "SHAADI.COM",
    accent: "rose",
  },
  {
    date: "08–09 December 2025",
    title: "Your Hello that I couldn’t see…",
    heading: "A hello that waited… ♡",
    story: "8 December ko tumne mujhe Shaadi.com par pehla “Hello” bheja tha, lekin tumhare paas premium nahi tha, isliye tum mera message dekh nahi paayi.\n\n9 December ko tumne premium liya aur mera Hello dekha. Phir hamari pehli proper conversation shuru hui — raat 10:30 PM se 12:50 AM tak. Lagbhag 2.5 ghante tak hum baatein karte rahe, aur beech-beech mein bahut saare happiness emojis bhi the. 😅",
    note: "You sent me a hello… ♡ (but I had no idea then!)",
    icon: Mail,
    symbol: "♡",
    artLabel: "HELLO! ♡",
    accent: "gold",
  },
  {
    date: "10–12 December 2025",
    title: "Our First Conversation",
    heading: "And then we talked… ♡",
    story: "9 December ki raat hamari pehli conversation hui. Woh baatein itni natural aur special lagiं ki ek simple chat hamari khoobsurat kahaani ki shuruaat ban gayi.\n\n10 December ko maine tumhe apni mummy ki Instagram ID se request bheji. 11 December ko dobara request bheji, aur finally 12 December ko tumne accept kar li.",
    note: "The day we finally talked… ♡",
    icon: Smartphone,
    symbol: "♡",
    artLabel: "OUR FIRST CHAT",
    accent: "sage",
  },
];

const pageMotion: Variants = {
  initial: (direction: number) => ({ x: direction > 0 ? 72 : -72, opacity: 0, rotateY: direction > 0 ? -5 : 5 }),
  animate: { x: 0, opacity: 1, rotateY: 0, transition: { duration: 0.42, ease: "easeOut" } },
  exit: (direction: number) => ({ x: direction > 0 ? -54 : 54, opacity: 0, rotateY: direction > 0 ? 3 : -3, transition: { duration: 0.24, ease: "easeIn" } }),
};

export default function WireframePage() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();
  const memoryIndex = Math.floor(page / 2);
  const isStory = page % 2 === 1;
  const memory = memories[memoryIndex];
  const Icon = memory.icon;

  const go = (next: number) => {
    const bounded = Math.max(0, Math.min(memories.length * 2 - 1, next));
    if (bounded === page) return;
    setDirection(bounded > page ? 1 : -1);
    setPage(bounded);
  };

  return (
    <main className="story-shell">
      <div className="story-glow story-glow-a" />
      <div className="story-glow story-glow-b" />
      <header className="story-topbar">
        <a className="story-brand" href="/"><ArrowLeft size={18}/><span>Our Love Story ♡</span></a>
        <div className="story-top-meta"><span className="story-live-dot" /> OUR LITTLE STORY</div>
      </header>

      <section className="story-stage" aria-label="Our story scrapbook">
        <div className="story-progress">
          <div className="story-progress-dots" aria-label={`Page ${page + 1} of 6`}>
            {memories.map((item, i) => (
              <span className={i === memoryIndex ? "memory-dot current" : "memory-dot"} key={item.title}>
                <i className={page >= i * 2 ? "page-dot filled" : "page-dot"} />
                <i className={page >= i * 2 + 1 ? "page-dot filled" : "page-dot"} />
              </span>
            ))}
          </div>
          <span className="story-progress-label">MEMORY {memoryIndex + 1} OF 3 <b>·</b> {isStory ? "STORY" : "VISUAL"}</span>
        </div>

        <div className="story-card-wrap">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={page}
              className={`story-card ${memory.accent} ${isStory ? "story-card-reading" : "story-card-visual"}`}
              custom={direction}
              variants={pageMotion}
              initial={reduceMotion ? false : "initial"}
              animate="animate"
              exit={reduceMotion ? undefined : "exit"}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55 || info.velocity.x < -450) go(page + 1);
                if (info.offset.x > 55 || info.velocity.x > 450) go(page - 1);
              }}
            >
              <div className="story-paper-corner" />
              <div className="story-card-topline">
                <span>OUR LOVE STORY ♡</span>
                <span>MEMORY {String(memoryIndex + 1).padStart(2, "0")}</span>
              </div>

              {!isStory ? (
                <div className="visual-page-content">
                  <div className="memory-tag">Memory {String(memoryIndex + 1).padStart(2,"0")}</div>
                  <div className={`illustration-frame scene-${memoryIndex}`}>
                    <div className="illustration-halo" />
                    <span className="illustration-spark spark-one">✳</span>
                    <span className="illustration-spark spark-two">✧</span>
                    <span className="illustration-spark spark-three">✳</span>
                    <div className="illustration-symbol"><Icon strokeWidth={1.15} /></div>{memoryIndex===0 && <><div className="scene-one-plant plant-left"><i/><i/><i/><i/><i/></div><div className="scene-one-desk"><div className="scene-one-laptop"><div className="scene-one-screen"><Heart size={15} fill="currentColor"/><b>Shaadi.com</b></div><div className="scene-one-keyboard"/></div><div className="scene-one-books"><i/><i/><i/></div><div className="scene-one-cup"><Coffee size={21}/><Heart size={10} fill="currentColor"/></div></div><div className="scene-one-plant plant-right"><i/><i/><i/><i/></div></>}{memoryIndex===1 && <div className="illustration-props envelope"><Heart fill="currentColor"/></div>}{memoryIndex===2 && <div className="illustration-props phone"><MessageCircle/><span>Hi! 👋</span><span>Hello! 😊</span></div>}
                    <div className="illustration-number">{memory.symbol}</div>
                    <span className="illustration-caption">{memory.artLabel}</span>
                  </div>
                  <h1 className="visual-title">{memory.title}<span>♡</span></h1>
                  <p className="visual-date"><CalendarDays size={14}/> {memory.date}</p>
                  <p className="visual-subtitle">{memory.heading}</p>
                  <div className="visual-bottom-mark">✧ &nbsp; A PAGE FROM OUR STORY &nbsp; ✧</div>
                </div>
              ) : (
                <div className="reading-page-content">
                  <div className="memory-tag">OUR STORY · {memory.date.toUpperCase()}</div>
                  <h1 className="reading-title">{memory.heading}<span>♡</span></h1>
                  <div className="reading-rule"><i /></div>
                  <div className="reading-copy">
                    {memory.story.split("\n\n").map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                  </div>
                  <blockquote className="reading-note">“{memory.note}”</blockquote>
                  <div className="reading-signature">With love, always <Heart size={14} fill="currentColor" /></div>
                </div>
              )}
            </motion.article>
          </AnimatePresence>
        </div>

        <footer className="story-controls">
          <button className="story-arrow" onClick={() => go(page - 1)} disabled={page === 0} aria-label="Previous page"><ArrowLeft size={18} /></button>
          <div className="story-page-count"><strong>{page + 1}</strong><span> / 6</span></div>
          <button className="story-arrow next" onClick={() => go(page + 1)} disabled={page === 5} aria-label="Next page"><ArrowRight size={18} /></button>
        </footer>
      </section>

      <div className="story-bottom-hint"><Sparkles size={13} /> SWIPE LEFT → NEXT <span>│</span> SWIPE RIGHT → PREVIOUS</div>
    </main>
  );
}
