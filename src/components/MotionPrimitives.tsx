import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {type ReactNode, useRef} from 'react';

export const FRAMER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const FRAMER_SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 28,
  mass: 0.8,
};

export const FRAMER_SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 26,
};

interface BlurRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

export function BlurReveal({
  children,
  className = '',
  delay = 0,
  y = 28,
  duration = 0.7,
}: BlurRevealProps) {
  return (
    <motion.div
      initial={{opacity: 0, y, scale: 0.985, filter: 'blur(8px)'}}
      whileInView={{opacity: 1, y: 0, scale: 1, filter: 'blur(0px)'}}
      viewport={{once: true, amount: 0.15}}
      transition={{duration, delay, ease: FRAMER_EASE}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({
  children,
  className = '',
  strength = 0.22,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {stiffness: 260, damping: 20, mass: 0.5});
  const springY = useSpring(y, {stiffness: 260, damping: 20, mass: 0.5});

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{x: springX, y: springY}}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function ScrollProgressBar() {
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{scaleX}}
      className="fixed top-0 left-0 right-0 h-[2px] bg-accent origin-left z-[60] pointer-events-none"
    />
  );
}

interface ScrollWordRevealProps {
  text: string;
  className?: string;
}

export function ScrollWordReveal({text, className = ''}: ScrollWordRevealProps) {
  const containerRef = useRef<HTMLQuoteElement>(null);
  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.52'],
  });

  const words = text.split(' ');

  return (
    <blockquote ref={containerRef} className={className}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1.4 / words.length);
        return (
          <ScrollWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
            isLast={idx === words.length - 1}
          />
        );
      })}
    </blockquote>
  );
}

interface ScrollWordProps {
  word: string;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  range: [number, number];
  isLast: boolean;
}

function ScrollWord({word, progress, range, isLast}: ScrollWordProps) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  const y = useTransform(progress, range, [6, 0]);

  return (
    <motion.span
      style={{opacity, y}}
      className="inline-block will-change-transform"
    >
      {word}
      {!isLast ? '\u00A0' : ''}
    </motion.span>
  );
}
