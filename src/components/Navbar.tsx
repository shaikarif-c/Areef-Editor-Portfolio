import {motion, useMotionValueEvent, useScroll} from 'motion/react';
import {useEffect, useState} from 'react';
import {PROFILE} from '../data/portfolio';
import {FRAMER_EASE, FRAMER_SPRING, FRAMER_SPRING_SNAPPY, Magnetic} from './MotionPrimitives';
import {ResilientImage} from './ResilientImage';

const NAV_LINKS = [
  {id: 'works', label: 'Works', href: '#works'},
  {id: 'toolkit', label: 'Toolkit', href: '#toolkit'},
  {id: 'about', label: 'About', href: '#about'},
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [isScrolled, setIsScrolled] = useState(false);
  const {scrollY} = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 40);
  });

  useEffect(() => {
    const sectionIds = ['overview', 'works', 'toolkit', 'about', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{opacity: 0, y: -24, scale: 0.96}}
      animate={{opacity: 1, y: 0, scale: 1}}
      transition={{duration: 0.65, ease: FRAMER_EASE}}
      className="sticky top-0 z-50 pt-5 px-gutter-lg flex justify-center"
    >
      <motion.nav
        aria-label="Primary navigation"
        animate={{
          backgroundColor: isScrolled
            ? 'rgba(30, 30, 30, 0.82)'
            : 'rgba(30, 30, 30, 0.60)',
        }}
        transition={{duration: 0.25, ease: 'easeOut'}}
        className="w-full max-w-2xl rounded-full backdrop-blur-xl border border-on-surface/15 px-3 py-2 flex items-center justify-between gap-gutter-md shadow-2xl"
      >
        <motion.a
          href="#overview"
          whileHover={{scale: 1.02}}
          whileTap={{scale: 0.98}}
          transition={FRAMER_SPRING_SNAPPY}
          className="flex items-center gap-gutter-sm pl-1 pr-2 rounded-full whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <motion.div
            whileHover={{rotate: -6, scale: 1.08}}
            transition={FRAMER_SPRING}
            className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant bg-surface-container-high shrink-0"
          >
            <ResilientImage
              src={PROFILE.avatarUrl}
              alt="Shaik Areef avatar"
              className="w-full h-full object-cover object-[50%_35%]"
              fallbackLabel="SA"
              fallbackIcon="person"
            />
          </motion.div>
          <span className="font-headline text-label-lg text-on-surface">
            {PROFILE.name}
          </span>
        </motion.a>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-on-surface'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={FRAMER_SPRING}
                    className="absolute inset-0 rounded-full bg-on-surface/10 border border-on-surface/10"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}

          <Magnetic strength={0.18} className="ml-1">
            <motion.a
              href="#contact"
              whileHover={{scale: 1.04}}
              whileTap={{scale: 0.96}}
              transition={FRAMER_SPRING_SNAPPY}
              className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-opacity duration-state-change whitespace-nowrap shrink-0"
            >
              <span>Contact</span>
            </motion.a>
          </Magnetic>
        </div>
      </motion.nav>
    </motion.header>
  );
}
