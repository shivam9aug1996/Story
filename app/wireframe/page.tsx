"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart, Monitor, MessageCircle, Instagram, Sparkles } from "lucide-react";

const memories = [
  {
    date: "07 December 2025",
    title: "The Beginning",
    heading: "A little step. A beautiful beginning.",
    story: "7 December 2025 ko tumne Shaadi.com par register kiya tha. Shayad tab humein bilkul idea nahi tha ki yeh chhota sa step hamari zindagi ki itni khoobsurat kahaani ki shuruaat ban jayega.",
    note: "Ek chhota sa step, aur zindagi ki sabse pyaari shuruaat.",
    icon: Monitor,
    symbol: "01",
    artLabel: "THE FIRST STEP",
    accent: "rose",
  },
  {
    date: "08–09 December 2025",
    title: "Our First Hello",
    heading: "A hello that found its way.",
    story: "8 December ko maine tumhe Shaadi.com par pehla “Hello” bheja tha, lekin tumhare paas premium nahi tha, isliye tum mera message dekh nahi paayi.\n\n9 December ko tumne premium liya aur mera Hello dekha. Phir shuru hui hamari pehli proper conversation, jo raat 10:30 PM se 12:50 AM tak chali. Lagbhag 2.5 ghante tak hum baatein karte rahe, aur beech-beech mein bahut saare happiness emojis bhi the. 😅",
    note: "10:30 PM se 12:50 AM — woh 2.5 ghante kab nikal gaye pata hi nahi chala.",
    icon: MessageCircle,
    symbol: "♡",
    artLabel: "THE FIRST HELLO",
    accent: "gold",
  },
  {
    date: "10–12 December 2025",
    title: "Instagram Connection",
    heading: "A new way to stay connected.",
    story: "10 December ko maine tumhe apni mummy ki Instagram ID se request bheji.\n\n11 December ko maine dobara request bheji, aur finally 12 December ko tumne request accept kar li.\n\nShaadi.com se Instagram tak, hamari baaton ka ek naya raasta khul gaya.",
    note: "Mummy ki ID se bheji request, aur hamari baaton ka naya raasta.",
    icon: Instagram,
    symbol: "♡",
    artLabel: "A NEW CONNECTION",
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
        <a className="story-brand" href="/"><span>♡</span> Shivam &amp; Gauri</a>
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
                <span>SHIVAM <i>♡</i> GAURI</span>
                <span>MEMORY {String(memoryIndex + 1).padStart(2, "0")}</span>
              </div>

              {!isStory ? (
                <div className="visual-page-content">
                  <div className="memory-tag">A MOMENT TO REMEMBER</div>
                  <div className="illustration-frame">
                    <div className="illustration-halo" />
                    <span className="illustration-spark spark-one">✳</span>
                    <span className="illustration-spark spark-two">✧</span>
                    <span className="illustration-spark spark-three">✳</span>
                    <div className="illustration-symbol"><Icon strokeWidth={1.15} /></div>
                    <div className="illustration-number">{memory.symbol}</div>
                    <span className="illustration-caption">{memory.artLabel}</span>
                  </div>
                  <h1 className="visual-title">{memory.title}<span>♡</span></h1>
                  <p className="visual-date">{memory.date}</p>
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

      <div className="story-bottom-hint"><Sparkles size={13} /> SWIPE LEFT TO TURN THE PAGE <span>·</span> SWIPE RIGHT TO GO BACK</div>
    </main>
  );
}
