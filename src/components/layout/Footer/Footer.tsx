import type { NavLink } from "../../../types/content";
import styles from "./Footer.module.css";

interface FooterProps {
  brandName: string;
  logoEmoji: string;
  copyright: string;
  links: NavLink[];
}

export function Footer({ brandName, logoEmoji, copyright, links }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>{logoEmoji}</span>
          <span className={styles.brandName}>{brandName}</span>
        </div>
        <p className={styles.copyright}>{copyright}</p>
        <div className={styles.links}>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
