import {motion} from 'motion/react';
import {CLIENT_REVIEWS} from '../data/portfolio';
import {BlurReveal, FRAMER_EASE} from './MotionPrimitives';

const CLIENT_BADGE_AVATARS = [
  {id: 'c1', bg: '#2B2129', hair: '#1A161A', skin: '#C68B6B', shirt: '#3D314A'},
  {id: 'c2', bg: '#1F2933', hair: '#141414', skin: '#D49A73', shirt: '#7C2D12'},
  {id: 'c3', bg: '#1B2D38', hair: '#1C1917', skin: '#E0AC8B', shirt: '#1E3A5F'},
  {id: 'c4', bg: '#262626', hair: '#525252', skin: '#C89275', shirt: '#334155'},
  {id: 'c5', bg: '#2B2B2B', hair: '#27201C', skin: '#E6B99C', shirt: '#171717'},
];

function ClientPortraitAvatar({
  bg,
  hair,
  skin,
  shirt,
}: {
  bg: string;
  hair: string;
  skin: string;
  shirt: string;
}) {
  return (
    <svg viewBox="0 0 40 40" className="w-full h-full" aria-hidden="true">
      <rect width="40" height="40" fill={bg} />
      <path d="M6 40c1-8 7-12 14-12s13 4 14 12H6z" fill={shirt} />
      <circle cx="20" cy="18" r="7.5" fill={skin} />
      <path
        d="M12.5 17c0-5 3.5-8.5 7.5-8.5s7.5 3.5 7.5 8.5c-1.5-2.5-4-3.5-7.5-3.5S14 14.5 12.5 17z"
        fill={hair}
      />
    </svg>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-t border-outline-variant"
    >
      <div className="max-w-5xl mx-auto px-gutter-lg py-20">
        {/* Header matching reference: split headline with floating accent dot + 99+ Happy clients badge */}
        <BlurReveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-12">
          <h2
            id="reviews-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface leading-[1.15]"
          >
            Hear from what{' '}
            <span className="relative inline-block text-accent">
              my
              <span
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-accent"
                aria-hidden="true"
              />
            </span>
            <br />
            <span className="text-accent">clients have to say.</span>
          </h2>

          <div className="flex items-center gap-3.5 shrink-0">
            <div className="flex items-center -space-x-2.5" aria-hidden="true">
              {CLIENT_BADGE_AVATARS.map((avatar, index) => (
                <div
                  key={avatar.id}
                  style={{zIndex: index + 1}}
                  className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-surface bg-surface-container shadow-md"
                >
                  <ClientPortraitAvatar
                    bg={avatar.bg}
                    hair={avatar.hair}
                    skin={avatar.skin}
                    shirt={avatar.shirt}
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-0.5">
              <div
                className="flex items-center gap-0.5 text-accent"
                aria-label="5 out of 5 stars"
              >
                {Array.from({length: 5}).map((_, index) => (
                  <span
                    key={index}
                    className="material-symbols-outlined text-label-lg"
                    style={{fontVariationSettings: "'FILL' 1"}}
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
              <span className="font-label text-label-sm text-on-surface-variant">
                99+ Happy clients
              </span>
            </div>
          </div>
        </BlurReveal>

        {/* Client Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {CLIENT_REVIEWS.map((review, index) => (
            <motion.article
              key={review.id}
              initial={{opacity: 0, y: 28, scale: 0.97, filter: 'blur(6px)'}}
              whileInView={{opacity: 1, y: 0, scale: 1, filter: 'blur(0px)'}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: FRAMER_EASE,
              }}
              whileHover={{y: -4}}
              className="rounded-lg bg-surface-container border border-outline-variant hover:border-outline p-6 flex flex-col justify-between gap-6 transition-colors duration-card-hover ease-card-hover shadow-lg"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-accent"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({length: review.rating}).map((_, starIdx) => (
                      <span
                        key={starIdx}
                        className="material-symbols-outlined text-label-lg"
                        style={{fontVariationSettings: "'FILL' 1"}}
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high border border-outline-variant font-mono text-[11px] text-on-surface-variant">
                    {review.category}
                  </span>
                </div>

                <p className="font-body text-body-md text-on-surface text-pretty">
                  “{review.quote}”
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-outline-variant">
                <div className="w-9 h-9 rounded-full bg-primary/15 border border-primary/30 text-accent font-headline text-label-sm flex items-center justify-center shrink-0">
                  {review.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-headline text-label-lg text-on-surface truncate">
                    {review.name}
                  </p>
                  <p className="font-label text-label-sm text-on-surface-variant truncate">
                    {review.role}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
