export const SITE_NAME = "Bastien Tanésie";

export const linkedInProfile = {
  label: "LinkedIn",
  href: "https://www.linkedin.com/in/bastientanesie/",
} as const;

export const profiles = [
  linkedInProfile,
  { label: "Bluesky", href: "https://bsky.app/profile/bastien.tanesie.fr" },
  { label: "GitHub", href: "https://github.com/bastientanesie" },
] as const;

export const licenses = [
  {
    key: "codeLicense",
    href: "https://opensource.org/license/mit",
  },
  {
    key: "contentLicense",
    href: "https://creativecommons.org/licenses/by-nc/4.0/",
  },
] as const;

export const themeColors = { light: "#fcfcf9", dark: "#0d0e08" } as const;
