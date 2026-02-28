import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { defaultFooterLinks } from './footerLinks.config';
import type { FooterLinkGroup } from './footerLinks.config';
import styles from './Footer.module.css';

export interface FooterProps {
  className?: string;
  links?: FooterLinkGroup[];
}

export async function Footer({
  className = '',
  links = defaultFooterLinks,
}: FooterProps) {
  const t = await getTranslations('footer');
  const year = new Date().getFullYear();

  return (
    <footer className={[styles.footer, className].filter(Boolean).join(' ')}>
      {/* Grain / noise texture overlay */}
      <div className={styles.noise} aria-hidden="true" />

      <div className={styles.container}>
        {/* ── Top: logo + navigation columns ─────────────────────── */}
        <div className={styles.top}>
          {/* Brand logo mark */}
          <Link href="/" className={styles.logoLink} aria-label={t('brandName')}>
            <svg
              className={styles.logoIcon}
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect width="14" height="14" rx="3" fill="currentColor" />
              <rect
                x="18"
                width="14"
                height="14"
                rx="3"
                fill="currentColor"
                fillOpacity="0.6"
              />
              <rect
                y="18"
                width="14"
                height="14"
                rx="3"
                fill="currentColor"
                fillOpacity="0.6"
              />
              <rect
                x="18"
                y="18"
                width="14"
                height="14"
                rx="3"
                fill="currentColor"
                fillOpacity="0.3"
              />
            </svg>
          </Link>

          {/* Navigation columns */}
          <nav className={styles.nav} aria-label="Footer navigation">
            {links.map((group) => (
              <div key={group.titleKey} className={styles.column}>
                <h3 className={styles.columnTitle}>
                  {/* next-intl accepts string keys when no global type augmentation is set */}
                  {t(group.titleKey as Parameters<typeof t>[0])}
                </h3>
                <ul className={styles.linkList}>
                  {group.links.map((link) => (
                    <li key={link.labelKey}>
                      <Link
                        href={link.href}
                        className={styles.navLink}
                        {...(link.href.startsWith('http')
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                      >
                        {t(link.labelKey as Parameters<typeof t>[0])}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* ── Bottom: copyright bar ───────────────────────────────── */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            {t('copyright', { year })}
          </p>
        </div>
      </div>

      {/* ── Giant brand name — clipped at the bottom edge ──────────── */}
      <div className={styles.brandWrap} aria-hidden="true">
        <span className={styles.brandName}>{t('brandName')}</span>
      </div>
    </footer>
  );
}
