import {motion} from 'motion/react';
import {PROFILE} from '../data/portfolio';
import {FRAMER_EASE, ScrollWordReveal} from './MotionPrimitives';
import {ResilientImage} from './ResilientImage';

export function EditorialQuote() {
  return (
    <section className="max-w-3xl mx-auto px-gutter-lg py-20 text-center flex flex-col items-center gap-gutter-lg">
      <ScrollWordReveal
        text={PROFILE.quote}
        className="font-headline text-headline-md text-on-surface text-balance"
      />
      <motion.div
        initial={{opacity: 0, y: 18, scale: 0.96, filter: 'blur(6px)'}}
        whileInView={{opacity: 1, y: 0, scale: 1, filter: 'blur(0px)'}}
        viewport={{once: true, amount: 0.5}}
        transition={{duration: 0.65, delay: 0.12, ease: FRAMER_EASE}}
        className="flex items-center gap-gutter-sm"
      >
        <ResilientImage
          src={PROFILE.portraitUrl}
          alt={PROFILE.name}
          className="w-10 h-10 rounded-full object-cover border border-outline-variant"
          fallbackLabel="SA"
          fallbackIcon="person"
        />
        <div className="text-left">
          <p className="font-headline text-label-lg text-on-surface">
            {PROFILE.name}
          </p>
          <p className="font-label text-label-sm text-on-surface-variant">
            {PROFILE.roleFull}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
