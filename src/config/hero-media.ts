/**
 * Hero background — optimized files in public/images/ after `npm run optimize-images`.
 * Use a single sharp gym photo with a full srcset (480–1920). Avoid 480-only sources on retina.
 */
export type HeroBackgroundSlide = {
  /** Base name matching optimize-images output (e.g. "over_shoulder_jab") */
  base: string;
  alt: string;
};

export const heroBackgroundSlides: HeroBackgroundSlide[] = [
  {
    base: 'over_shoulder_jab',
    alt: 'Boxing training at Temple Underground',
  },
];

/** Seconds per slide when crossfading (unused for a single photo) */
export const heroSlideDurationSec = 8;
