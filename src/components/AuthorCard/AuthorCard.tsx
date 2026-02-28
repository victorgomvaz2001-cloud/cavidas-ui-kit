import type { ReactNode } from 'react';
import { Avatar } from '../Avatar';
import styles from './AuthorCard.module.css';

export interface AuthorCardSocialMedia {
  twitter?: string;
  linkedin?: string;
  instagram?: string;
  facebook?: string;
  website?: string;
}

export interface AuthorCardProps {
  name: string;
  position: string;
  description: string;
  avatar?: string;
  socialMedia?: AuthorCardSocialMedia;
}

function getInitials(name: string) {
  return name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);
}

function IconTwitter() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 4l16 16M4 20L20 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function IconGlobe() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

export function AuthorCard({ name, position, description, avatar, socialMedia }: AuthorCardProps) {
  const socials = [
    socialMedia?.twitter   && { href: socialMedia.twitter,   icon: <IconTwitter />,   label: 'Twitter' },
    socialMedia?.linkedin  && { href: socialMedia.linkedin,  icon: <IconLinkedIn />,  label: 'LinkedIn' },
    socialMedia?.instagram && { href: socialMedia.instagram, icon: <IconInstagram />, label: 'Instagram' },
    socialMedia?.facebook  && { href: socialMedia.facebook,  icon: <IconFacebook />,  label: 'Facebook' },
    socialMedia?.website   && { href: socialMedia.website,   icon: <IconGlobe />,     label: 'Website' },
  ].filter(Boolean) as { href: string; icon: ReactNode; label: string }[];

  return (
    <div className={styles.card}>
      <div className={styles.left}>
        {avatar ? (
          <img className={styles.avatarImg} src={avatar} alt={name} />
        ) : (
          <Avatar initials={getInitials(name)} size="lg" type="secondary" />
        )}
        <p className={styles.name}>{name}</p>
        <p className={styles.position}>{position}</p>
        {socials.length > 0 && (
          <div className={styles.socials}>
            {socials.map((s) => (
              <a
                key={s.label}
                className={styles.socialLink}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        )}
      </div>
      <div className={styles.right}>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}
