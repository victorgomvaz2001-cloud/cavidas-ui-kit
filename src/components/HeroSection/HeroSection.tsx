import { Button } from '../Button/Button';
import styles from './HeroSection.module.css';

export interface HeroSectionProps {
  /** Small pill label above the headline */
  badge?: string;
  /** First line of the headline (inherits --color-fg) */
  headlinePart1: string;
  /** Second line of the headline (rendered in --ui-color-secondary) */
  headlinePart2: string;
  /** Body copy below the headline */
  subtitle: string;
  /** Label for the primary CTA button */
  ctaPrimary: string;
  /** Label for the secondary CTA button */
  ctaSecondary: string;
  className?: string;
}

export function HeroSection({
  badge,
  headlinePart1,
  headlinePart2,
  subtitle,
  ctaPrimary,
  ctaSecondary,
  className = '',
}: HeroSectionProps) {
  return (
    <section className={`${styles.hero} ${className}`}>

      {/* ── Noise texture ──────────────────────────────────────────── */}
      <div className={styles.noise} aria-hidden="true" />

      {/* ── Decorative orb — top right ─────────────────────────────── */}
      <div className={styles.orbWrap} aria-hidden="true">
        <div className={styles.orbOuter} />
        <div className={styles.orbInner} />
      </div>

      {/* ── Accent circle — bottom left ────────────────────────────── */}
      <div className={styles.orbAccent} aria-hidden="true" />

      {/* ── Content ────────────────────────────────────────────────── */}
      <div className={styles.container}>

        {/* Headline */}
        <h1 className={styles.headline}>
          <span className={styles.headlineLine1}>{headlinePart1}</span>
          <span className={styles.headlineLine2}>{headlinePart2}</span>
        </h1>

        {/* Subtitle */}
        <p className={styles.subtitle}>{subtitle}</p>

        {/* CTAs */}
        <div className={styles.ctaGroup}>
          <div className={styles.ctaWrapPrimary}>
            <Button variant="primary" size="lg" className={styles.ctaFullWidth}>
              {ctaPrimary}
            </Button>
          </div>
          <div className={styles.ctaWrapSecondary}>
            <Button variant="outlineSecondary" size="lg" className={styles.ctaFullWidth}>
              {ctaSecondary}
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
}
