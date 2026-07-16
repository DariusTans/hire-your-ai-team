import type { NavLink } from "../../../types/content";
import styles from "./Navbar.module.css";

interface NavbarProps {
  brandName: string;
  logoEmoji: string;
  links: NavLink[];
  cta: NavLink;
}

export function Navbar({ brandName, logoEmoji, links, cta }: NavbarProps) {
  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <a href="#top" className={styles.brand}>
          <span className={styles.logo}>{logoEmoji}</span>
          <span className={styles.brandName}>{brandName}</span>
        </a>
        <div className={styles.links}>
          {links.map((link) => (
            <a key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
          <a href={cta.href} className={styles.cta}>
            {cta.label}
          </a>
        </div>
      </div>
    </nav>
  );
}
