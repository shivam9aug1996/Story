"use client";

import { useState, useCallback, useEffect } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
  type PanInfo,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  CalendarDays,
  Coffee,
  Laptop,
  Mail,
  MessageCircle,
  Signal,
  Wifi,
  BatteryMedium,
  type LucideProps,
} from "lucide-react";

function ChatIcon(props: LucideProps) {
  return <MessageCircle {...props} />;
}

const memories = [
  {
    date: "07 Dec 2025",
    title: "I registered on Shaadi.com",
    heading: "The beginning of our story…",
    story:
      "7 December 2025 ko maine Shaadi.com par register kiya tha. Tab nahi pata tha ki yeh chhota sa step mujhe meri zindagi ke sabse special person — tum, Gauri — tak le aayega.",
    note: "The first step towards each other ♡",
    icon: Laptop,
    artLabel: "SHAADI.COM",
    accent: "rose",
  },
  {
    date: "08–09 Dec 2025",
    title: "Your Hello that I couldn’t see…",
    heading: "A hello that waited… ♡",
    story:
      "8 December ko tumne mujhe Shaadi.com par pehla “Hello” bheja tha, lekin tumhare paas premium nahi tha, isliye tum mera message dekh nahi paayi.\n\n9 December ko tumne premium liya aur mera Hello dekha. Phir hamari pehli proper conversation shuru hui — raat 10:30 PM se 12:50 AM tak. Lagbhag 2.5 ghante tak hum baatein karte rahe, aur beech-beech mein bahut saare happiness emojis bhi the. 😅",
    note: "You sent me a hello… ♡ (but I had no idea then!)",
    icon: Mail,
    artLabel: "HELLO! ♡",
    accent: "gold",
  },
  {
    date: "10–12 Dec 2025",
    title: "Our First Conversation",
    heading: "And then we talked… ♡",
    story:
      "9 December ki raat hamari pehli conversation hui. Woh baatein itni natural aur special lagiं ki ek simple chat hamari khoobsurat kahaani ki shuruaat ban gayi.\n\n10 December ko maine tumhe apni mummy ki Instagram ID se request bheji. 11 December ko dobara request bheji, aur finally 12 December ko tumne accept kar li.",
    note: "The day we finally talked… ♡",
    icon: ChatIcon,
    artLabel: "OUR FIRST CHAT",
    accent: "sage",
  },
] as const;

const TOTAL_PAGES = memories.length * 2;

const pageMotion: Variants = {
  initial: (direction: number) => ({
    x: direction > 0 ? 56 : -56,
    opacity: 0,
  }),
  animate: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
    transition: { duration: 0.22, ease: "easeIn" },
  }),
};

export default function Home() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();

  const memoryIndex = Math.floor(page / 2);
  const isStory = page % 2 === 1;
  const memory = memories[memoryIndex];
  const Icon = memory.icon;

  const go = useCallback(
    (next: number) => {
      const bounded = Math.max(0, Math.min(TOTAL_PAGES - 1, next));
      if (bounded === page) return;
      setDirection(bounded > page ? 1 : -1);
      setPage(bounded);
    },
    [page],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(page + 1);
      if (e.key === "ArrowLeft") go(page - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, page]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -50 || info.velocity.x < -400) go(page + 1);
    if (info.offset.x > 50 || info.velocity.x > 400) go(page - 1);
  };

  return (
    <main className="device-stage">
      <div className="device-floral device-floral-left" aria-hidden />
      <div className="device-floral device-floral-right" aria-hidden />

      <motion.div
        className="phone-frame"
        layout
        role="application"
        aria-label="Our Love Story"
      >
        <div className="phone-status" aria-hidden>
          <span className="phone-time">9:41</span>
          <span className="phone-status-icons">
            <Signal size={14} strokeWidth={2.2} />
            <Wifi size={14} strokeWidth={2.2} />
            <BatteryMedium size={16} strokeWidth={2} />
          </span>
        </div>

        <header className="phone-header">
          <button
            type="button"
            className="phone-back"
            onClick={() => go(page - 1)}
            disabled={page === 0}
            aria-label="Previous page"
          >
            <ArrowLeft size={20} strokeWidth={2} />
          </button>
          <motion.div
            className="phone-header-center"
            initial={false}
            key={`heading-${memoryIndex}`}
          >
            <h1 className="phone-title">
              Our Love Story <Heart size={16} fill="currentColor" className="phone-title-heart" />
            </h1>
            <div className="phone-progress" aria-label={`Page ${page + 1} of ${TOTAL_PAGES}`}>
              {Array.from({ length: TOTAL_PAGES }, (_, i) => (
                <span
                  key={i}
                  className={
                    i === page
                      ? "phone-progress-dot current"
                      : i < page
                        ? "phone-progress-dot done"
                        : "phone-progress-dot"
                  }
                />
              ))}
            </div>
          </motion.div>
          <span className="phone-header-spacer" aria-hidden />
        </header>

        <section className="phone-screen" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={page}
              className={`story-slide ${isStory ? "story-slide-story" : "story-slide-visual"} accent-${memory.accent}`}
              custom={direction}
              variants={pageMotion}
              initial={reduceMotion ? false : "initial"}
              animate="animate"
              exit={reduceMotion ? undefined : "exit"}
              drag={reduceMotion ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragEnd={onDragEnd}
            >
              <div className="story-slide-paper">
                {isStory ? (
                  <div className="story-body story-body-text">
                    <div className="memory-tape">Memory {String(memoryIndex + 1).padStart(2, "0")}</div>
                    <h2 className="story-heading">{memory.heading}</h2>
                    <motion.div
                      className="story-divider"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.1, duration: 0.35 }}
                    >
                      <Heart size={11} fill="currentColor" />
                    </motion.div>
                    <motion.div
                      className="story-paragraphs"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 }}
                    >
                      {memory.story.split("\n\n").map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </motion.div>
                    <p className="story-footnote">
                      <Heart size={10} fill="currentColor" /> {memory.note}
                    </p>
                    <p className="story-slide-date story-slide-date-inline">
                      <CalendarDays size={13} /> {memory.date}
                    </p>
                  </div>
                ) : (
                  <div className="story-body story-body-visual">
                    <div className="memory-tape">Memory {String(memoryIndex + 1).padStart(2, "0")}</div>
                    <div className={`art-panel scene-${memoryIndex}`}>
                      <div className="art-panel-glow" />
                      <div className="illustration-symbol">
                        <Icon strokeWidth={1.15} />
                      </div>
                      {memoryIndex === 0 && <MemoryOneIllustration />}
                      {memoryIndex === 1 && (
                        <div className="illustration-props envelope">
                          <Heart fill="currentColor" />
                        </div>
                      )}
                      {memoryIndex === 2 && (
                        <div className="illustration-props phone">
                          <MessageCircle />
                          <span>Hi! 👋</span>
                          <span>Hello! 😊</span>
                        </div>
                      )}
                      <span className="illustration-caption">{memory.artLabel}</span>
                    </div>
                    <h2 className="story-visual-title">{memory.title}</h2>
                    <p className="story-slide-date">
                      <CalendarDays size={13} /> {memory.date}
                    </p>
                    <p className="story-visual-tagline">{memory.heading}</p>
                    <p className="story-visual-caption">
                      <Heart size={10} fill="currentColor" /> {memory.note}
                    </p>
                  </div>
                )}
              </div>
            </motion.article>
          </AnimatePresence>
        </section>

        <footer className="phone-footer">
          <button
            type="button"
            className="phone-nav-btn"
            onClick={() => go(page - 1)}
            disabled={page === 0}
            aria-label="Previous"
          >
            <ArrowLeft size={18} />
          </button>
          <span className="phone-page-indicator" aria-live="polite">
            <strong>{page + 1}</strong> / {TOTAL_PAGES}
          </span>
          <button
            type="button"
            className="phone-nav-btn phone-nav-btn-primary"
            onClick={() => go(page + 1)}
            disabled={page === TOTAL_PAGES - 1}
            aria-label="Next"
          >
            <ArrowRight size={18} />
          </button>
        </footer>

        <p className="phone-swipe-hint" aria-hidden>
          Swipe or use arrows to turn the page
        </p>
      </motion.div>
    </main>
  );
}

function MemoryOneIllustration() {
  return (
    <>
      <motion.div
        className="scene-one-plant plant-left"
        aria-hidden
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15 }}
      >
        <i /><i /><i /><i /><i />
      </motion.div>
      <div className="scene-one-desk" aria-hidden>
        <motion.div
          className="scene-one-laptop"
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.08, duration: 0.45 }}
        >
          <div className="scene-one-screen">
            <Heart size={15} fill="currentColor" />
            <b>Shaadi.com</b>
          </div>
          <div className="scene-one-keyboard" />
        </motion.div>
        <motion.div
          className="scene-one-books"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <i /><i /><i />
        </motion.div>
        <motion.div
          className="scene-one-cup"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.25, type: "spring", stiffness: 260 }}
        >
          <Coffee size={21} />
          <Heart size={10} fill="currentColor" />
        </motion.div>
      </div>
      <motion.div className="scene-one-plant plant-right" aria-hidden>
        <i /><i /><i /><i />
      </motion.div>
    </>
  );
}