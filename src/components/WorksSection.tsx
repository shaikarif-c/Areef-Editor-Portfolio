import {motion} from 'motion/react';
import {useState} from 'react';
import {PORTFOLIO_PROJECTS, PROFILE, type PortfolioProject} from '../data/portfolio';
import {BlurReveal, FRAMER_EASE, FRAMER_SPRING, FRAMER_SPRING_SNAPPY} from './MotionPrimitives';
import {ProjectLightbox} from './ProjectLightbox';
import {ResilientImage} from './ResilientImage';

export function WorksSection() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  return (
    <section
      id="works"
      className="max-w-5xl mx-auto px-gutter-lg py-16"
    >
      <BlurReveal className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md mb-10">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase tracking-widest">
            My Creative Works
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Featured <span className="text-accent">Portfolio</span>
          </h2>
        </div>
        <div className="flex items-center gap-gutter-md">
          <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
            A showcase of short-form hooks, long-form narratives, and cinematic edits designed to hold viewer attention.
          </p>
          <span
            className="hidden md:inline-block w-3 h-3 rounded-full bg-accent shrink-0"
            aria-hidden="true"
          />
        </div>
      </BlurReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {PORTFOLIO_PROJECTS.map((project, index) => (
          <motion.button
            key={project.id}
            type="button"
            onClick={() => setSelectedProject(project)}
            initial={{opacity: 0, y: 36, scale: 0.97, filter: 'blur(8px)'}}
            whileInView={{opacity: 1, y: 0, scale: 1, filter: 'blur(0px)'}}
            viewport={{once: true, amount: 0.15}}
            transition={{
              duration: 0.72,
              delay: (index % 2) * 0.1,
              ease: FRAMER_EASE,
            }}
            whileHover="hover"
            whileTap={{scale: 0.985}}
            variants={{
              hover: {y: -6},
            }}
            className="group text-left flex flex-col h-full rounded-lg overflow-hidden bg-surface-container border border-outline-variant hover:border-outline transition-colors duration-card-hover ease-card-hover shadow-lg hover:shadow-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-surface-dim relative">
              <motion.div
                variants={{
                  hover: {scale: 1.06},
                }}
                transition={{duration: 0.5, ease: FRAMER_EASE}}
                className="w-full h-full"
              >
                <ResilientImage
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackLabel={project.title}
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dim/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="p-5 w-full flex items-center justify-between gap-gutter-md">
              <div>
                <h3 className="font-headline text-title-md text-on-surface group-hover:text-on-primary transition-colors duration-state-change">
                  {project.title}
                </h3>
                <p className="font-label text-label-sm text-on-surface-variant">
                  {project.subtitle}
                </p>
              </div>
              <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant group-hover:text-on-surface transition-colors duration-state-change">
                <motion.span
                  variants={{
                    hover: {x: 3, y: -3},
                  }}
                  transition={FRAMER_SPRING_SNAPPY}
                  className="material-symbols-outlined text-label-lg"
                  aria-hidden="true"
                >
                  north_east
                </motion.span>
                <span>View Work</span>
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <BlurReveal
        delay={0.12}
        className="mt-10 flex flex-wrap items-center justify-center gap-gutter-lg"
      >
        <motion.a
          href={PROFILE.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{y: -2}}
          transition={FRAMER_SPRING}
          className="group inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
        >
          <span>View all edits on YouTube (@aq.graphix)</span>
          <span
            className="material-symbols-outlined text-label-lg transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          >
            north_east
          </span>
        </motion.a>
        <motion.a
          href={PROFILE.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{y: -2}}
          transition={FRAMER_SPRING}
          className="group inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
        >
          <span>Instagram (@aq.graphix)</span>
          <span
            className="material-symbols-outlined text-label-lg transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          >
            north_east
          </span>
        </motion.a>
      </BlurReveal>

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
