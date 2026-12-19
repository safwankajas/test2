import { PROFILE_DATA } from "../data/profileData";

const { site, profile, socialLinks, seo } = PROFILE_DATA;

export const SITE_CONFIG = {
  ...site,
  jobTitle: profile.jobTitle,
  location: profile.location,
  ogImage: `${site.url}${site.ogImagePath}`,
  sameAs: socialLinks.map((link) => link.url),
};

export const PAGE_SEO = Object.fromEntries(
  Object.entries(seo).map(([key, meta]) => [
    key,
    {
      ...meta,
      canonical: `${site.url}${meta.path}`,
    },
  ])
);
