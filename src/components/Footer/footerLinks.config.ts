export interface FooterLink {
  /** Translation key inside the "footer" namespace */
  labelKey: string;
  href: string;
}

export interface FooterLinkGroup {
  /** Translation key inside the "footer" namespace */
  titleKey: string;
  links: FooterLink[];
}

/**
 * Default navigation structure.
 * Keys must match those defined in the "footer" namespace of your message files.
 */
export const defaultFooterLinks: FooterLinkGroup[] = [
  {
    titleKey: 'col1Title',
    links: [
      { labelKey: 'home', href: '/' },
      { labelKey: 'about', href: '/about' },
      { labelKey: 'blog', href: '/blog' },
      { labelKey: 'events', href: '/events' },
    ],
  },
  {
    titleKey: 'col2Title',
    links: [
      { labelKey: 'terms', href: '/terms' },
      { labelKey: 'privacy', href: '/privacy' },
      { labelKey: 'cookies', href: '/cookies' },
    ],
  },
  {
    titleKey: 'col3Title',
    links: [
      { labelKey: 'twitter', href: 'https://x.com' },
      { labelKey: 'instagram', href: 'https://instagram.com' },
      { labelKey: 'github', href: 'https://github.com' },
    ],
  },
];
