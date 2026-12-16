import type { UnpluginIcon } from "./ui";

export type ActiveOptions = { exact?: boolean | undefined };

/** Image source that also accepts image-tooling picture objects structurally. */
export type ImageSource =
  | string
  | {
      img: { src: string; w?: number | undefined; h?: number | undefined };
      sources?: Record<string, string> | undefined;
    };

export type SidebarNavLink = {
  href: string;
  label: string;
  icon?: string | undefined; // String name, not an icon component, so this type does not pull the icon bundle.
  activeOptions?: ActiveOptions | undefined;
  newTab?: boolean | undefined;
  children?: SidebarNavLink[] | undefined;
};

export type WebsiteConfig = {
  company: Company;
  site: {
    url: string;
    canonical: string;
    title: string;
    version: string;
    headline: string;
    logo?: string | undefined;
    /** Intrinsic logo dimensions, used as the Open Graph fallback image size. */
    logoWidth?: number | undefined;
    logoHeight?: number | undefined;
    favicon: string;
    backgroundImage?: string | undefined;
    themeColor?: string | undefined;
    header: {
      logo: string;
      /** Intrinsic dimensions of the header logo, when smaller than the share logo. */
      logoWidth?: number | undefined;
      logoHeight?: number | undefined;
      links: {
        href: string;
        label: string;
        activeOptions?: ActiveOptions | undefined;
        download?: boolean | undefined;
        children?: {
          href: string;
          label: string;
          activeOptions?: ActiveOptions | undefined;
        }[];
      }[];
      buttons?: {
        href: string;
        label: string;
        icon: string;
        download?: boolean | undefined;
      }[];
      showTitle?: boolean | undefined;
    };
    banner?: {
      title: string;
      description: string;
      action: string;
    };
    sidebar?: {
      links: SidebarNavLink[];
      associations?: Association[] | undefined;
    };
    footer: {
      // General links such as privacy policy etc.
      links: {
        href: string;
        label: string;
      }[];
      associations?: Association[] | undefined;
    };
    /** A meta description shows up in the results of Google and other search engines. It should be between 120 and 170 characters. */
    description: string;
    keywords?: string | undefined;
    ogLocale?: string | undefined;
    twitterHandle?: string | undefined;
    /** Master PWA icon (SVG import); generator reads this from config.ts. */
    pwaIcon?: string | undefined;
    cta: CTA;
    notFoundMessage: string;
  };
};

export type DashboardConfigProps = {
  company: Company;
  site: {
    title: string;
    namespace: string;
    rpId: string;
    url: string;
    shortUrl: string;
    description: string;
    version: string;
    favicon: string;
    headerLogo?: string | undefined;
    footerLogo?: string | undefined;
    /** Master PWA icon (SVG import); generator reads this from config.ts. */
    pwaIcon?: string | undefined;
    footerUrl: string;
    changelogUrl?: string | undefined;
    keywords: string;
    helpUrl: string;
    helpEmail: string;
  };
};

export type CTA = {
  title: string;
  description: string;
  actionHref: string;
  actionLabel: string;
  actionIcon?: string | UnpluginIcon | undefined;
  color?: string | undefined;
};

export type Association = {
  logo: ImageSource;
  text: string;
  href: string;
  alt: string;
  width: number;
};

export type Client = {
  name: string;
  logo: ImageSource;
  href: string;
};

type CompanySocialLink = {
  label: string;
  href: string;
  icon: string;
  handle?: string | undefined;
  contact?: boolean | undefined;
};

export type Company = {
  name: string;
  abn: string;
  acn?: string | undefined;
  email: string;
  social: Partial<{
    github: CompanySocialLink;
    email: CompanySocialLink;
    linkedin: CompanySocialLink;
    twitter: CompanySocialLink & { handle: string };
    facebook: CompanySocialLink;
    instagram: CompanySocialLink;
  }>;

  links?: { href:string, label:string }[],
  clients?: Client[] | undefined;
};
