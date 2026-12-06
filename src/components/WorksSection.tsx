import {motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {
  PORTFOLIO_PROJECTS,
  PROFILE,
  WORK_CATEGORIES,
  type PortfolioProject,
  type WorkCategory,
} from '../data/portfolio';
import {BlurReveal, FRAMER_EASE, FRAMER_SPRING, FRAMER_SPRING_SNAPPY} from './MotionPrimitives';
import {ProjectLightbox} from './ProjectLightbox';
import {ResilientImage} from './ResilientImage';

type CategoryFilter = 'All' | WorkCategory;

export function WorksSection() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      All: PORTFOLIO_PROJECTS.length,
      'Personal Branding': 0,
      'Brand Promos': 0,
      'Cinematic Edits': 0,
      'Motion Graphics': 0,
      'Documentary Videos': 0,
    };
    for (const project of PORTFOLIO_PROJECTS) {
      counts[project.category] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const filterTabs: readonly CategoryFilter[] = ['All', ...WORK_CATEGORIES];

  return (
    <section
      id="works"
      className="max-w-5xl mx-auto px-gutter-lg py-16"
    >
      <BlurReveal className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md mb-8">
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
            Edited work samples across personal branding, brand promos, cinematic cuts, motion graphics, and documentary storytelling.
          </p>
          <span
            className="hidden md:inline-block w-3 h-3 rounded-full bg-accent shrink-0"
            aria-hidden="true"
          />
        </div>
      </BlurReveal>

      <BlurReveal delay={0.05} className="mb-8">
        <div
          role="tablist"
          aria-label="Filter work samples by category"
          className="flex flex-wrap items-center gap-2"
        >
          {filterTabs.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-label-sm transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  isActive
                    ? 'text-on-primary'
                    : 'bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-outline'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeWorkCategory"
                    transition={FRAMER_SPRING}
                    className="absolute inset-0 rounded-full bg-primary shadow-md"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span
                  className={`relative z-10 font-mono text-[11px] ${
                    isActive ? 'text-on-primary/80' : 'text-on-surface-variant/70'
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>
      </BlurReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
        {filteredProjects.map((project, index) => (
          <motion.button
            key={project.id}
            type="button"
            onClick={() => setSelectedProject(project)}
            initial={{opacity: 0, y: 20, scale: 0.97}}
            animate={{opacity: 1, y: 0, scale: 1}}
            transition={{
              duration: 0.45,
              delay: (index % 3) * 0.06,
              ease: FRAMER_EASE,
            }}
            whileHover="hover"
            whileTap={{scale: 0.985}}
            variants={{
              hover: {y: -6},
            }}
            className="group text-left flex flex-col h-full rounded-lg overflow-hidden bg-surface-container border border-outline-variant hover:border-outline transition-colors duration-card-hover ease-card-hover shadow-lg hover:shadow-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-surface-dim relative">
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
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dim/70 via-surface-dim/10 to-transparent" />

              <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface-dim/80 backdrop-blur-md border border-on-surface/10 font-mono text-[11px] text-on-surface">
                {project.category}
              </span>

              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <motion.span
                  variants={{
                    hover: {scale: 1.12},
                  }}
                  transition={FRAMER_SPRING_SNAPPY}
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-dim/75 group-hover:bg-primary backdrop-blur-md border border-on-surface/20 group-hover:border-primary text-on-surface group-hover:text-on-primary shadow-xl transition-colors duration-state-change"
                >
                  <span
                    className="material-symbols-outlined text-headline-md"
                    style={{fontVariationSettings: "'FILL' 1"}}
                    aria-hidden="true"
                  >
                    play_arrow
                  </span>
                </motion.span>
              </div>
            </div>
            <div className="p-4 w-full flex items-center justify-between gap-gutter-md flex-1">
              <div className="min-w-0">
                <h3 className="font-headline text-title-md text-on-surface group-hover:text-on-primary transition-colors duration-state-change truncate">
                  {project.title}
                </h3>
                <p className="font-label text-label-sm text-on-surface-variant truncate">
                  {project.deliverable}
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
                <span>Watch</span>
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
