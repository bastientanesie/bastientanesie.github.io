const draftPages = [{ key: "about", href: "/about/" }] as const;

export const navigation = [
  { key: "home", href: "/" },
  ...(import.meta.env.DEV ? draftPages : []),
  { key: "howIWork", href: "/how-i-work/" },
  { key: "projects", href: "/projects/" },
  { key: "blog", href: "/blog/" },
] as const;
