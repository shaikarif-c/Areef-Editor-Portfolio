import {AnimatePresence, motion} from 'motion/react';
import {useEffect} from 'react';
import type {PortfolioProject} from '../data/portfolio';
import {FRAMER_EASE, FRAMER_SPRING, FRAMER_SPRING_SNAPPY} from './MotionPrimitives';

interface ProjectLightboxProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectLightbox({project, onClose}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.24, ease: 'easeOut'}}
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dim/85 backdrop-blur-md p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{opacity: 0, y: 28, scale: 0.94, filter: 'blur(6px)'}}
            animate={{opacity: 1, y: 0, scale: 1, filter: 'blur(0px)'}}
            exit={{opacity: 0, y: 18, scale: 0.96, filter: 'blur(4px)'}}
            transition={{duration: 0.36, ease: FRAMER_EASE}}
            className="w-full max-w-3xl rounded-lg bg-surface-container border border-outline-variant shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-outline-variant bg-surface-container-low">
              <div className="flex items-center gap-2 font-mono text-mono-sm text-on-surface-variant min-w-0 truncate">
                <span className="text-accent font-medium">{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.deliverable}</span>
              </div>
              <motion.button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                whileHover={{scale: 1.08, rotate: 90}}
                whileTap={{scale: 0.92}}
                transition={FRAMER_SPRING_SNAPPY}
                className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant text-on-surface hover:border-outline transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </motion.button>
            </div>

            <div className="relative aspect-video w-full bg-surface-dim overflow-hidden shrink-0">
              <iframe
                src={project.embedUrl}
                title={project.title}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.38, delay: 0.08, ease: FRAMER_EASE}}
              className="p-6 sm:p-7 flex flex-col gap-5 overflow-y-auto"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h3
                    id="lightbox-project-title"
                    className="font-headline text-headline-md text-on-surface"
                  >
                    {project.title}
                  </h3>
                  <p className="font-label text-label-sm text-on-surface-variant">
                    {project.subtitle}
                  </p>
                </div>

                <motion.a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{scale: 1.03}}
                  whileTap={{scale: 0.96}}
                  transition={FRAMER_SPRING}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-opacity duration-state-change whitespace-nowrap shrink-0"
                >
                  <span>Open in {project.platformLabel}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    north_east
                  </span>
                </motion.a>
              </div>

              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {project.summary}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-outline-variant text-label-sm text-on-surface-variant">
                <span className="font-mono text-mono-sm text-on-surface">Workflow:</span>
                {project.tools.map((tool, index) => (
                  <span key={tool} className="inline-flex items-center gap-2">
                    <span>{tool}</span>
                    {index < project.tools.length - 1 && <span aria-hidden="true">·</span>}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
