import {motion, useScroll, useTransform} from 'motion/react';
import {useRef} from 'react';
import {PROFILE} from '../data/portfolio';
import {
  BlurReveal,
  FRAMER_EASE,
  FRAMER_SPRING,
  FRAMER_SPRING_SNAPPY,
  Magnetic,
} from './MotionPrimitives';

export function FooterSection() {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const {scrollYProgress} = useScroll({
    target: wordmarkRef,
    offset: ['start end', 'end end'],
  });

  const wordmarkY = useTransform(scrollYProgress, [0, 1], [56, 0]);
  const wordmarkScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.85], [0.25, 1]);

  return (
    <footer
      id="contact"
      className="border-t border-outline-variant pt-20 overflow-hidden bg-surface-dim/40"
    >
      <div className="max-w-5xl mx-auto px-gutter-lg flex flex-col gap-12">
        <BlurReveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md max-w-xl">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-widest">
              Contact &amp; Collaboration
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Ready to <span className="text-accent">level up</span> your Content?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Let&apos;s collaborate on your next project. Reach out directly or check out my handles for updates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <Magnetic strength={0.2}>
              <motion.a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover="hover"
                whileTap={{scale: 0.96}}
                variants={{hover: {scale: 1.03}}}
                transition={FRAMER_SPRING_SNAPPY}
                className="inline-flex items-center gap-gutter-sm px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-xl hover:opacity-95 transition-opacity duration-state-change whitespace-nowrap shrink-0"
              >
                <span>WhatsApp Direct</span>
                <motion.span
                  variants={{hover: {x: 3, y: -3}}}
                  transition={FRAMER_SPRING_SNAPPY}
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  north_east
                </motion.span>
              </motion.a>
            </Magnetic>
            <Magnetic strength={0.18}>
              <motion.a
                href={`mailto:${PROFILE.email}`}
                whileHover={{scale: 1.03}}
                whileTap={{scale: 0.96}}
                transition={FRAMER_SPRING_SNAPPY}
                className="inline-flex items-center gap-gutter-sm px-6 py-3 rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-lg hover:border-outline transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  mail
                </span>
                <span>Email Me</span>
              </motion.a>
            </Magnetic>
          </div>
        </BlurReveal>

        {/* Contact Details Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md pb-10 border-b border-outline-variant items-stretch">
          <motion.a
            href={PROFILE.telUrl}
            initial={{opacity: 0, y: 24, filter: 'blur(6px)'}}
            whileInView={{opacity: 1, y: 0, filter: 'blur(0px)'}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.55, delay: 0, ease: FRAMER_EASE}}
            whileHover={{y: -4}}
            className="group rounded-md bg-surface-container border border-outline-variant p-5 flex flex-col justify-between gap-gutter-md hover:border-outline transition-colors duration-state-change"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-on-surface-variant">
                Call / Telegram
              </span>
              <span
                className="material-symbols-outlined text-title-md text-on-surface-variant group-hover:text-on-surface transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              >
                call
              </span>
            </div>
            <span className="font-mono text-mono-sm text-on-surface tabular-nums">
              {PROFILE.phoneDisplay}
            </span>
          </motion.a>

          <motion.a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{opacity: 0, y: 24, filter: 'blur(6px)'}}
            whileInView={{opacity: 1, y: 0, filter: 'blur(0px)'}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.55, delay: 0.06, ease: FRAMER_EASE}}
            whileHover={{y: -4}}
            className="group rounded-md bg-surface-container border border-outline-variant p-5 flex flex-col justify-between gap-gutter-md hover:border-outline transition-colors duration-state-change"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-on-surface-variant">
                WhatsApp Direct
              </span>
              <span
                className="material-symbols-outlined text-title-md text-on-surface-variant group-hover:text-on-surface transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              >
                chat
              </span>
            </div>
            <span className="font-mono text-mono-sm text-on-surface tabular-nums">
              {PROFILE.phoneDisplay}
            </span>
          </motion.a>

          <motion.a
            href={`mailto:${PROFILE.email}`}
            initial={{opacity: 0, y: 24, filter: 'blur(6px)'}}
            whileInView={{opacity: 1, y: 0, filter: 'blur(0px)'}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.55, delay: 0.12, ease: FRAMER_EASE}}
            whileHover={{y: -4}}
            className="group rounded-md bg-surface-container border border-outline-variant p-5 flex flex-col justify-between gap-gutter-md hover:border-outline transition-colors duration-state-change"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-on-surface-variant">
                Email Address
              </span>
              <span
                className="material-symbols-outlined text-title-md text-on-surface-variant group-hover:text-on-surface transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              >
                mail
              </span>
            </div>
            <span className="font-label text-label-sm text-on-surface break-all">
              {PROFILE.email}
            </span>
          </motion.a>

          <motion.div
            initial={{opacity: 0, y: 24, filter: 'blur(6px)'}}
            whileInView={{opacity: 1, y: 0, filter: 'blur(0px)'}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.55, delay: 0.18, ease: FRAMER_EASE}}
            whileHover={{y: -4}}
            className="rounded-md bg-surface-container border border-outline-variant hover:border-outline p-5 flex flex-col justify-between gap-gutter-md transition-colors duration-state-change"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-on-surface-variant">
                Social Channels
              </span>
              <span
                className="material-symbols-outlined text-title-md text-on-surface-variant"
                aria-hidden="true"
              >
                smart_display
              </span>
            </div>
            <div className="flex items-center gap-gutter-md">
              <motion.a
                href={PROFILE.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{y: -1}}
                transition={FRAMER_SPRING}
                className="font-label text-label-lg text-on-surface hover:text-accent transition-colors duration-state-change"
              >
                YouTube
              </motion.a>
              <motion.a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{y: -1}}
                transition={FRAMER_SPRING}
                className="font-label text-label-lg text-on-surface hover:text-accent transition-colors duration-state-change"
              >
                Instagram
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Footer Menu */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-lg">
            <a
              href="#overview"
              className="font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
            >
              Overview
            </a>
            <a
              href="#works"
              className="font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
            >
              Works
            </a>
            <a
              href="#toolkit"
              className="font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
            >
              Toolkit
            </a>
            <a
              href="#about"
              className="font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
            >
              About
            </a>
          </div>
          <span className="font-label text-label-sm text-on-surface-variant">
            © 2026 {PROFILE.name}
          </span>
        </div>
      </div>

      {/* Oversized Brand Wordmark with Scroll-Linked Rise */}
      <div
        ref={wordmarkRef}
        className="max-w-6xl mx-auto px-gutter-lg pt-10 pb-4 text-center overflow-hidden"
      >
        <motion.p
          style={{y: wordmarkY, scale: wordmarkScale, opacity: wordmarkOpacity}}
          className="font-display text-display-xl-mobile md:text-display-xl text-accent tracking-tight uppercase select-none will-change-transform"
        >
          SHAIK AREEF
        </motion.p>
      </div>
    </footer>
  );
}
