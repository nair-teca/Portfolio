import type { Locale } from "@/i18n/dictionaries";
import Hero from "./Hero";

type Props = { locale: Locale };

// Step 2 adds the case study cards and the projects section here.
export default function HomePage({ locale }: Props) {
  return (
    <>
      <Hero locale={locale} />
    </>
  );
}
