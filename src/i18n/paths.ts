import type { Locale } from "./dictionaries";

// English lives at "/", Portuguese under "/pt".
// localizedHref("pt", "/case-studies/sim-backoffice") -> "/pt/case-studies/sim-backoffice"
// localizedHref("pt", "/#cases") -> "/pt#cases"
export function localizedHref(locale: Locale, href: string): string {
  const [path, hash] = href.split("#");
  const clean = path === "" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const withLocale = locale === "en" ? clean : clean === "/" ? "/pt" : `/pt${clean}`;
  return hash ? `${withLocale}#${hash}` : withLocale;
}

// "/pt/case-studies/x" -> "/case-studies/x"
export function stripLocale(pathname: string): string {
  if (pathname === "/pt") return "/";
  if (pathname.startsWith("/pt/")) return pathname.slice(3);
  return pathname;
}
