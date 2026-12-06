import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {CAPABILITY_CARDS, TOOLKIT_SOFTWARE} from '../data/portfolio';
import {BlurReveal, FRAMER_EASE, FRAMER_SPRING, FRAMER_SPRING_SNAPPY} from './MotionPrimitives';

const CARD_REST_ROTATIONS = [-3, 2, -2, 2];
const STICKY_TOP_CLASSES = [
  'lg:sticky lg:top-32',
  'lg:sticky lg:top-36',
  'lg:sticky lg:top-40',
  'lg:sticky lg:top-44',
];

export function ToolkitSection() {
  const [selectedSoftwareId, setSelectedSoftwareId] = useState<string | null>(null);

  const activeSoftware = TOOLKIT_SOFTWARE.find((s) => s.id === selectedSoftwareId) ?? null;

  const toggleSoftware = (id: string) => {
    setSelectedSoftwareId((current) => (current === id ? null : id));
  };

  return (
    <section id="toolkit" className="max-w-5xl mx-auto px-gutter-lg py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Sticky Intro & Software Badges */}
        <BlurReveal className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-widest">
              Tools that I use
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Professional Toolkit
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Industry-standard editing, compositing, and graphic design tools combined for fast turnarounds and studio-grade polish.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-3"
            role="group"
            aria-label="Filter capabilities by software"
          >
            {TOOLKIT_SOFTWARE.map((software, index) => {
              const isSelected = selectedSoftwareId === software.id;
              return (
                <motion.button
                  key={software.id}
                  type="button"
                  onClick={() => toggleSoftware(software.id)}
                  aria-pressed={isSelected}
                  initial={{opacity: 0, y: 12, scale: 0.94}}
                  whileInView={{opacity: 1, y: 0, scale: 1}}
                  viewport={{once: true, amount: 0.2}}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.05,
                    ease: FRAMER_EASE,
                  }}
                  whileHover={{y: -2, scale: 1.03}}
                  whileTap={{scale: 0.95}}
                  className={`inline-flex items-center gap-gutter-sm px-4 py-2 rounded-full border font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                    isSelected
                      ? 'bg-surface-container-high border-accent text-on-surface shadow-lg'
                      : 'bg-surface-container border-outline-variant text-on-surface hover:border-outline'
                  }`}
                >
                  {software.badgeType === 'monogram' ? (
                    <span
                      className="inline-flex items-center justify-center w-6 h-6 rounded-sm bg-primary font-mono text-label-sm text-on-primary"
                      aria-hidden="true"
                    >
                      {software.badgeValue}
                    </span>
                  ) : (
                    <span
                      className="inline-flex items-center justify-center w-6 h-6 rounded-sm bg-surface-container-high text-on-surface"
                      aria-hidden="true"
                    >
                      <span className="material-symbols-outlined text-label-lg">
                        {software.badgeValue}
                      </span>
                    </span>
                  )}
                  <span>{software.name}</span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {activeSoftware && (
              <motion.div
                key={activeSoftware.id}
                initial={{opacity: 0, y: 10, filter: 'blur(4px)'}}
                animate={{opacity: 1, y: 0, filter: 'blur(0px)'}}
                exit={{opacity: 0, y: -6, filter: 'blur(4px)'}}
                transition={{duration: 0.28, ease: FRAMER_EASE}}
                className="flex items-start justify-between gap-4 pt-3 border-t border-outline-variant"
              >
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  <span className="font-headline text-on-surface">{activeSoftware.name}:</span>{' '}
                  {activeSoftware.description}
                </p>
                <motion.button
                  type="button"
                  onClick={() => setSelectedSoftwareId(null)}
                  whileHover={{scale: 1.04}}
                  whileTap={{scale: 0.96}}
                  transition={FRAMER_SPRING_SNAPPY}
                  className="font-label text-label-sm text-accent hover:underline whitespace-nowrap shrink-0"
                >
                  Show all
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </BlurReveal>

        {/* Right Sticky Tilted Stacked Cards (Signature Framer Stacking Deck) */}
        <div className="lg:col-span-7 flex flex-col gap-8 items-center">
          {CAPABILITY_CARDS.map((card, index) => {
            const isCrimson = card.variant === 'crimson';
            const isHighlighted =
              !selectedSoftwareId || card.relatedSoftwareIds.includes(selectedSoftwareId);
            const restRotate = CARD_REST_ROTATIONS[index] ?? 0;

            return (
              <motion.article
                key={card.id}
                initial={{opacity: 0, y: 48, scale: 0.94, rotate: restRotate * 1.6}}
                whileInView={{
                  opacity: selectedSoftwareId && !isHighlighted ? 0.42 : 1,
                  y: 0,
                  scale: selectedSoftwareId && isHighlighted ? 1.02 : 1,
                  rotate: selectedSoftwareId && isHighlighted ? 0 : restRotate,
                }}
                viewport={{once: true, amount: 0.2}}
                animate={{
                  opacity: selectedSoftwareId && !isHighlighted ? 0.42 : 1,
                  scale: selectedSoftwareId && isHighlighted ? 1.02 : 1,
                  rotate: selectedSoftwareId && isHighlighted ? 0 : restRotate,
                }}
                whileHover={{
                  rotate: 0,
                  scale: 1.03,
                  y: -6,
                  zIndex: 20,
                }}
                transition={FRAMER_SPRING}
                style={{zIndex: index + 1}}
                className={`w-full max-w-md rounded-lg p-7 flex flex-col gap-gutter-md shadow-2xl cursor-default will-change-transform ${
                  STICKY_TOP_CLASSES[index] ?? ''
                } ${
                  isCrimson
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container border border-outline-variant text-on-surface'
                }`}
              >
                <header className="flex items-center gap-gutter-sm">
                  <span
                    className={`material-symbols-outlined text-headline-md ${
                      isCrimson ? 'text-on-primary' : 'text-accent'
                    }`}
                    aria-hidden="true"
                  >
                    {card.icon}
                  </span>
                  <h3
                    className={`font-headline text-title-lg ${
                      isCrimson ? 'text-on-primary' : 'text-on-surface'
                    }`}
                  >
                    {card.title}
                  </h3>
                </header>
                <p
                  className={`font-body text-body-md ${
                    isCrimson ? 'text-on-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {card.description}
                </p>
                <footer className="flex flex-wrap items-center gap-gutter-sm pt-1">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 rounded-full border text-label-sm ${
                        isCrimson
                          ? 'border-on-primary/50 text-on-primary'
                          : 'border-outline-variant text-on-surface-variant'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </footer>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
