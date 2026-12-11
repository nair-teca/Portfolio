import type { ReactNode } from "react";
import { inter, oswald } from "@/app/fonts";
import type { Locale } from "@/i18n/dictionaries";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "@/app/globals.css";

type Props = {
  locale: Locale;
  children: ReactNode;
};

// Shared <html> for both languages, so each one gets the right lang attribute.
export default function RootShell({ locale, children }: Props) {
  return (
    <html lang={locale} className={`${oswald.variable} ${inter.variable}`}>
      <body>
        <Navbar locale={locale} />
        <main className="theme-light">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
