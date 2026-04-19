export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  author: string;
  email: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  socialLinks: string[];
  twitter?: {
    site: string;
    creator: string;
  };
  verification?: {
    google?: string;
    bing?: string;
  };
  /** Path to author photo (relative to site root, e.g. '/avatar.jpg'). Used in Person schema. */
  authorImage?: string;
  /**
   * Set to false if your blog post images already match your theme color
   * and you don't want the brand color overlay applied on top of them.
   */
  blogImageOverlay?: boolean;
  /**
   * Branding configuration
   * Logo files: Replace SVGs in src/assets/branding/
   * Favicon: Replace in public/favicon.svg
   */
  branding: {
    /** Logo alt text for accessibility */
    logo: {
      alt: string;
      /** Path to logo image for structured data (e.g. '/logo.png'). Add a PNG to public/ and set this. */
      imageUrl?: string;
    };
    /** Favicon path (lives in public/) */
    favicon: {
      svg: string;
    };
    /** Theme colors for manifest and browser UI */
    colors: {
      /** Browser toolbar color (hex) */
      themeColor: string;
      /** PWA splash screen background (hex) */
      backgroundColor: string;
    };
  };
}

const siteConfig: SiteConfig = {
  name: 'ColombiaDevs | Comunidad de developers en Colombia',
  description:
    'Comunidad de developers en Colombia. Aprende programación, comparte conocimiento y crece profesionalmente con otros devs. Sin gatekeeping, sin humo, solo developers ayudando a developers.',
  url: 'https://colombiadevs.github.io',
  ogImage: '/og-default.svg',
  author: 'ColombiaDevs Community',
  email: 'hello@colombiadevs.dev',
  address: {
    street: '',
    city: 'Colombia',
    state: '',
    zip: '',
    country: 'Colombia',
  },
  socialLinks: [
    'https://reddit.com/r/colombiadevs',      // Subreddit primario
    'https://github.com/ColombiaDevs',
    'https://x.com/ColombiaDevs',
    'https://www.linkedin.com/company/colombiadevs',
  ],
  twitter: {
    site: 'https://x.com/ColombiaDevs',
    creator: '@ColombiaDevs',
  },
  verification: undefined,
  authorImage: undefined,
  blogImageOverlay: true,
  branding: {
    logo: {
      alt: 'ColombiaDevs',
      imageUrl: '/favicon.svg',
    },
    favicon: {
      svg: '/favicon.svg',
    },
    colors: {
      themeColor: '#2F5BFF',      // ColombiaDevs indigo
      backgroundColor: '#0F172A',  // Dark blue-black
    },
  },
};

export default siteConfig;
