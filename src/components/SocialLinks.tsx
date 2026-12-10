import type { IconType } from "react-icons";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { site } from "@/config/site";
import { getDictionary, type Locale } from "@/i18n/dictionaries";
import styles from "./SocialLinks.module.css";

type Props = {
  locale: Locale;
  // "icons": round icon-only pills (hero). "labeled": icon + text pills (footer).
  variant: "icons" | "labeled";
};

type Item = { href: string; label: string; text: string; Icon: IconType; external: boolean };

export default function SocialLinks({ locale, variant }: Props) {
  const t = getDictionary(locale).contact;

  const items: Item[] = [
    site.email && { href: `mailto:${site.email}`, label: t.email, text: site.email, Icon: MdOutlineEmail, external: false },
    site.linkedin && { href: site.linkedin, label: t.linkedin, text: "LinkedIn", Icon: FaLinkedinIn, external: true },
    site.github && { href: site.github, label: t.github, text: "GitHub", Icon: FaGithub, external: true },
  ].filter(Boolean) as Item[];

  if (items.length === 0) return null;

  return (
    <ul className={variant === "icons" ? styles.icons : styles.labeled} aria-label={t.label}>
      {items.map(({ href, label, text, Icon, external }) => (
        <li key={href}>
          <a
            href={href}
            className={styles.pill}
            aria-label={variant === "icons" ? label : undefined}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            <Icon aria-hidden="true" className={styles.icon} />
            {variant === "labeled" && <span>{text}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
