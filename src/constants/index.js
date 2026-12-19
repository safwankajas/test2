import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  lazim_hostel,
  placement,
  sherryfitz,
  tractorsupply,
  threejs,
  threejspng,
} from "../assets";
import { PROFILE_DATA } from "../data/profileData";

const ASSET_MAP = {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  lazim_hostel,
  placement,
  sherryfitz,
  tractorsupply,
  threejs,
  threejspng,
};

export const navLinks = PROFILE_DATA.navLinks;
export const socialLinks = PROFILE_DATA.socialLinks;
export const siteInfo = PROFILE_DATA.site;
export const profileInfo = PROFILE_DATA.profile;
export const awards = PROFILE_DATA.awards;
export const certifications = PROFILE_DATA.certifications;
export const skillGroups = PROFILE_DATA.skillGroups;
export const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || PROFILE_DATA.emailjs.serviceId,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || PROFILE_DATA.emailjs.templateId,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || PROFILE_DATA.emailjs.publicKey,
};

export const services = PROFILE_DATA.services.map(({ iconKey, ...rest }) => ({
  ...rest,
  icon: iconKey ? ASSET_MAP[iconKey] : null,
}));

export const technologies = PROFILE_DATA.technologies.map(({ iconKey, ...rest }) => ({
  ...rest,
  icon: iconKey ? ASSET_MAP[iconKey] : null,
}));

export const experiences = PROFILE_DATA.experiences.map(({ iconKey, ...rest }) => ({
  ...rest,
  icon: iconKey ? ASSET_MAP[iconKey] : null,
}));

export const projects = PROFILE_DATA.projects.map(({ imageKey, ...rest }) => ({
  ...rest,
  image: imageKey ? ASSET_MAP[imageKey] : null,
}));
