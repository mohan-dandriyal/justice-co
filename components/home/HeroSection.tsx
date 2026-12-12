"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { Fragment, useEffect, useState } from "react";
import { Container } from "@/components/common/Container";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import type { HeroSlide, LinkItem } from "@/types/content";

const interval = 6500;
const ease = [0.22, 1, 0.36, 1] as const;

/** Each slide gets a distinct, slow camera move. */
const cameras = [
  { from: { scale: 1.02, x: "0%", y: "0%" }, to: { scale: 1.14, x: "-2%", y: "-1%" } },
  { from: { scale: 1.16, x: "2%", y: "0%" }, to: { scale: 1.04, x: "-1%", y: "1%" } },
  { from: { scale: 1.04, x: "-2%", y: "1%" }, to: { scale: 1.15, x: "1.5%", y: "-1%" } },
  { from: { scale: 1.15, x: "0%", y: "-1.5%" }, to: { scale: 1.03, x: "0%", y: "1%" } },
];

interface HeroLabels {
  scroll: string;
  previous: string;
  next: string;
  pause: string;
  play: string;
  carouselLabel: string;
  slide: string;
}

export function HeroSection({
  slides,
  actions,
  labels,
}: {
  slides: HeroSlide[];
  actions: LinkItem[];
  labels: HeroLabels;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const slide = slides[index];
  const camera = cameras[index % cameras.length];
  const playing = !paused && !reducedMotion && slides.length > 1;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((current) => (current + 1) % slides.length), interval);
    return () => clearTimeout(timer);
  }, [index, playing, slides.length]);

  function turn(direction: number) {
    setIndex((current) => (current + direction + slides.length) % slides.length);
  }

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label={labels.carouselLabel}
      data-hero
    >
      <div className="hero-visual" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div
            className="hero-media"
            key={slide.image.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 1.6, ease: "easeInOut" }}
          >
            <motion.div
              className="hero-camera"
              initial={reducedMotion ? false : camera.from}
              animate={reducedMotion ? undefined : camera.to}
              transition={{ duration: interval / 1000 + 2, ease: "linear" }}
            >
              <Image
                src={slide.image.src}
                alt=""
                fill
                sizes="100vw"
                quality={75}
                preload={index === 0}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="hero-shade" />
      </div>

      <Container className="hero-content">
        <div className="hero-copy" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.title}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
                exit: { opacity: 0, y: -16, transition: { duration: 0.35 } },
              }}
            >
              <motion.p
                className="eyebrow"
                variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.7, ease }}
              >
                {slide.eyebrow}
              </motion.p>
              <h1 className="hero-title">
                {slide.title.split(" ").map((word, position) => (
                  <Fragment key={`${word}-${position}`}>
                    <span className="word-mask">
                      <motion.span
                        className="word"
                        variants={{ hidden: { y: "110%" }, visible: { y: "0%" } }}
                        transition={{ duration: 0.9, ease }}
                      >
                        {word}
                      </motion.span>
                    </span>{" "}
                  </Fragment>
                ))}
              </h1>
              <motion.p
                className="hero-description"
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.8, ease }}
              >
                {slide.description}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>
        <motion.div
          className="button-group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease }}
        >
          {actions.map((action, position) => (
            <PrimaryButton key={action.href} link={action} outline={position > 0} />
          ))}
        </motion.div>
      </Container>

      <Container className="hero-bottom">
        <a href="#the-firm" className="hero-scroll">
          <span className="scroll-line" aria-hidden="true" />
          {labels.scroll}
        </a>
        <div className="slide-indicators" role="group" aria-label={labels.carouselLabel}>
          {slides.map(({ title }, position) => (
            <button
              key={title}
              type="button"
              className={index === position ? "selected" : ""}
              aria-label={`${labels.slide} ${position + 1}: ${title}`}
              aria-current={index === position}
              onClick={() => setIndex(position)}
            >
              <span className="indicator-number">{String(position + 1).padStart(2, "0")}</span>
              <span className="indicator-track">
                {index === position && (
                  <motion.span
                    className="indicator-fill"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: playing ? interval / 1000 : 0, ease: "linear" }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
        <div className="hero-arrows">
          <button
            type="button"
            className="icon-button"
            onClick={() => turn(-1)}
            aria-label={labels.previous}
          >
            <ArrowLeft size={17} strokeWidth={1.6} />
          </button>
          <button
            type="button"
            className="icon-button"
            onClick={() => turn(1)}
            aria-label={labels.next}
          >
            <ArrowRight size={17} strokeWidth={1.6} />
          </button>
          <button
            type="button"
            className="icon-button hero-autoplay"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? labels.play : labels.pause}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      </Container>
    </section>
  );
}
