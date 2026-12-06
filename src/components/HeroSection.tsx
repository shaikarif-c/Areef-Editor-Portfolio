import {motion, useScroll, useTransform} from 'motion/react';
import {useRef} from 'react';
import {PROFILE, STRIP_TOOLS} from '../data/portfolio';
import {FRAMER_EASE, FRAMER_SPRING, FRAMER_SPRING_SNAPPY, Magnetic} from './MotionPrimitives';
import {ResilientImage} from './ResilientImage';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const {scrollYProgress} = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const shapeX = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const creativelyX = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const avatarY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const avatarScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  const marqueeItems = [0, 1, 2, 3];

  return (
    <>
      {/* Hero / Overview Section */}
      <section
        ref={heroRef}
        id="overview"
        className="max-w-6xl mx-auto px-gutter-lg pt-8 pb-14 relative overflow-hidden"
      >
        {/* Giant Background Typography with Scroll Parallax */}
        <div className="relative flex flex-col items-center justify-center pt-2 pb-4">
          <motion.h1
            style={{y: textY}}
            className="select-none text-center pointer-events-none flex flex-col items-center leading-none"
          >
            <span className="overflow-hidden block">
              <motion.span
                style={{x: shapeX}}
                initial={{opacity: 0, y: 64, filter: 'blur(12px)'}}
                animate={{opacity: 1, y: 0, filter: 'blur(0px)'}}
                transition={{duration: 0.85, ease: FRAMER_EASE}}
                className="block font-display text-display-xl-mobile md:text-display-xl text-on-surface tracking-tight uppercase will-change-transform"
              >
                SHAPE
              </motion.span>
            </span>
            <span className="overflow-hidden block">
              <motion.span
                style={{x: creativelyX}}
                initial={{opacity: 0, y: 64, filter: 'blur(12px)'}}
                animate={{opacity: 1, y: 0, filter: 'blur(0px)'}}
                transition={{duration: 0.9, delay: 0.1, ease: FRAMER_EASE}}
                className="block font-display text-display-xl-mobile md:text-display-xl text-accent tracking-tight uppercase will-change-transform"
              >
                CREATIVELY
              </motion.span>
            </span>
          </motion.h1>

          {/* Centered 3D Avatar Framing Below Display Type */}
          <motion.div
            style={{y: avatarY, scale: avatarScale}}
            initial={{opacity: 0, y: 36, scale: 0.9, filter: 'blur(10px)'}}
            animate={{opacity: 1, y: 0, scale: 1, filter: 'blur(0px)'}}
            transition={{duration: 0.95, delay: 0.18, ease: FRAMER_EASE}}
            className="relative z-10 -mt-4 sm:-mt-8 md:-mt-10 will-change-transform"
          >
            <motion.div
              animate={{y: [0, -7, 0]}}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              whileHover={{scale: 1.03, rotate: 1}}
              className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden bg-gradient-to-b from-surface-container-high/60 via-surface-container/70 to-surface shadow-2xl"
            >
              <ResilientImage
                src={PROFILE.avatarUrl}
                alt="Portrait of Shaik Areef"
                className="w-full h-full object-cover object-[50%_35%]"
                fallbackLabel="Shaik Areef"
                fallbackIcon="face"
              />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface to-transparent pointer-events-none" />
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Left Intro + Bottom Right CTA Pill */}
        <motion.div
          initial={{opacity: 0, y: 24, filter: 'blur(8px)'}}
          animate={{opacity: 1, y: 0, filter: 'blur(0px)'}}
          transition={{duration: 0.85, delay: 0.32, ease: FRAMER_EASE}}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg pt-4"
        >
          <div className="flex flex-col gap-gutter-xs max-w-sm text-left">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-widest">
              {PROFILE.roleShort}
            </span>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {PROFILE.bioLead}
            </p>
          </div>

          <Magnetic strength={0.22} className="self-start sm:self-auto">
            <motion.a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover="hover"
              whileTap={{scale: 0.96}}
              variants={{
                hover: {scale: 1.03},
              }}
              transition={FRAMER_SPRING_SNAPPY}
              className="group inline-flex items-center gap-gutter-sm px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-xl hover:opacity-95 transition-opacity duration-state-change whitespace-nowrap shrink-0"
            >
              <span>Let&apos;s Collaborate</span>
              <motion.span
                variants={{
                  hover: {x: 3, y: -3},
                }}
                transition={FRAMER_SPRING_SNAPPY}
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                north_east
              </motion.span>
            </motion.a>
          </Magnetic>
        </motion.div>
      </section>

      {/* Monochrome Strip — Seamless Framer Infinite Marquee */}
      <motion.section
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{duration: 0.7, delay: 0.42, ease: FRAMER_EASE}}
        aria-label="Toolkit and craft highlights"
        className="border-y border-outline-variant bg-surface-container-low/50 overflow-hidden marquee-container"
      >
        <div className="max-w-6xl mx-auto py-5 marquee-mask overflow-hidden">
          <div className="marquee-track items-center">
            {marqueeItems.map((loopIdx) => (
              <div
                key={loopIdx}
                aria-hidden={loopIdx > 0}
                className="flex items-center shrink-0 gap-10 pr-10"
              >
                <div className="flex items-center gap-gutter-md shrink-0">
                  <div className="flex items-center gap-1 text-accent" aria-hidden="true">
                    {Array.from({length: 5}).map((_, index) => (
                      <span
                        key={index}
                        className="material-symbols-outlined text-label-lg"
                        style={{fontVariationSettings: "'FILL' 1"}}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="font-label text-label-sm text-on-surface whitespace-nowrap">
                    Short-Form &amp; Cinematic Edits
                  </span>
                </div>

                <span className="w-1.5 h-1.5 rounded-full bg-outline shrink-0" aria-hidden="true" />

                <div className="flex items-center gap-8 text-on-surface-variant shrink-0">
                  {STRIP_TOOLS.map((tool) => (
                    <span
                      key={`${loopIdx}-${tool}`}
                      className="font-headline text-label-lg whitespace-nowrap hover:text-on-surface transition-colors duration-state-change"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <span className="w-1.5 h-1.5 rounded-full bg-accent/70 shrink-0" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Floating Frosted-Glass Quick Contact Pill */}
      <motion.div
        initial={{opacity: 0, y: 20, scale: 0.94}}
        animate={{opacity: 1, y: 0, scale: 1}}
        transition={{duration: 0.75, delay: 0.48, ease: FRAMER_EASE}}
        className="md:sticky md:top-20 z-40 flex justify-center px-gutter-lg pt-6 pointer-events-none"
      >
        <motion.div
          whileHover={{y: -2}}
          transition={FRAMER_SPRING}
          className="pointer-events-auto rounded-full bg-surface-container/65 backdrop-blur-xl border border-on-surface/15 px-5 py-2.5 flex flex-wrap items-center justify-center gap-gutter-lg shadow-2xl"
        >
          <div className="text-left">
            <p className="font-headline text-label-sm text-on-surface">Speak to me</p>
            <p className="font-label text-label-sm text-on-surface-variant">
              WhatsApp, Telegram, or Email
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <motion.a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Direct"
              whileHover={{scale: 1.12, y: -2}}
              whileTap={{scale: 0.92}}
              transition={FRAMER_SPRING_SNAPPY}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary shadow-md"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
            </motion.a>
            <motion.a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Shaik Areef"
              whileHover={{scale: 1.12, y: -2}}
              whileTap={{scale: 0.92}}
              transition={FRAMER_SPRING_SNAPPY}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant text-on-surface hover:border-outline transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                mail
              </span>
            </motion.a>
            <motion.a
              href={PROFILE.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube Channel"
              whileHover={{scale: 1.12, y: -2}}
              whileTap={{scale: 0.92}}
              transition={FRAMER_SPRING_SNAPPY}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant text-on-surface hover:border-outline transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                smart_display
              </span>
            </motion.a>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
