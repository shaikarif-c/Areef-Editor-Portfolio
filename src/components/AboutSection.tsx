import {motion, useScroll, useTransform} from 'motion/react';
import {useRef} from 'react';
import {PROFILE} from '../data/portfolio';
import {BlurReveal, FRAMER_EASE, FRAMER_SPRING} from './MotionPrimitives';
import {ResilientImage} from './ResilientImage';

export function AboutSection() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const {scrollYProgress} = useScroll({
    target: portraitRef,
    offset: ['start end', 'end start'],
  });

  const portraitScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.02, 1]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  return (
    <section id="about" className="max-w-5xl mx-auto px-gutter-lg py-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        {/* Left Portrait & Role with Scroll Parallax */}
        <BlurReveal className="md:col-span-4 flex flex-col gap-gutter-md">
          <div
            ref={portraitRef}
            className="aspect-[3/4] w-full rounded-lg overflow-hidden bg-surface-container border border-outline-variant"
          >
            <motion.div
              style={{scale: portraitScale, y: portraitY}}
              className="w-full h-full will-change-transform"
            >
              <ResilientImage
                src={PROFILE.portraitUrl}
                alt="Studio portrait of Shaik Areef"
                className="w-full h-full object-cover"
                fallbackLabel={PROFILE.name}
                fallbackIcon="person"
              />
            </motion.div>
          </div>
          <div>
            <h2 className="font-headline text-title-lg text-on-surface">
              {PROFILE.name}
            </h2>
            <p className="font-label text-label-sm text-on-surface-variant">
              {PROFILE.rolePipe}
            </p>
          </div>
        </BlurReveal>

        {/* Right Bio, Education & Languages */}
        <div className="md:col-span-8 flex flex-col gap-gutter-xl">
          <BlurReveal delay={0.08} className="flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-widest">
              About Me
            </span>
            <p className="font-body text-body-lg text-on-surface text-pretty">
              {PROFILE.bioLead}
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {PROFILE.bioDetail}
            </p>
          </BlurReveal>

          {/* Education */}
          <BlurReveal delay={0.14} className="flex flex-col gap-gutter-md">
            <h3 className="font-headline text-title-lg text-on-surface">
              Education
            </h3>
            <motion.article
              whileHover={{y: -4}}
              transition={FRAMER_SPRING}
              className="rounded-lg bg-surface-container border border-outline-variant hover:border-outline p-6 flex flex-col gap-gutter-sm transition-colors duration-state-change"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div>
                  <h4 className="font-headline text-title-md text-on-surface">
                    {PROFILE.education.institution}
                  </h4>
                  <p className="font-label text-label-sm text-on-surface-variant">
                    {PROFILE.education.degree}
                  </p>
                </div>
                <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  {PROFILE.education.period}
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {PROFILE.education.summary}
              </p>
            </motion.article>
          </BlurReveal>

          {/* Languages */}
          <BlurReveal delay={0.2} className="flex flex-col gap-gutter-md">
            <div>
              <h3 className="font-headline text-title-lg text-on-surface">
                Languages
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Fluent communication channels for seamless project collaboration, script editing, and client relations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {PROFILE.languages.map((language, index) => (
                <motion.span
                  key={language}
                  initial={{opacity: 0, y: 12, scale: 0.92}}
                  whileInView={{opacity: 1, y: 0, scale: 1}}
                  viewport={{once: true, amount: 0.3}}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: FRAMER_EASE,
                  }}
                  whileHover={{y: -2, scale: 1.04}}
                  className="inline-flex items-center px-4 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-sm cursor-default"
                >
                  {language}
                </motion.span>
              ))}
            </div>
          </BlurReveal>
        </div>
      </div>
    </section>
  );
}
