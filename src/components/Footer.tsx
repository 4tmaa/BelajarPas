import Link from "next/link";
import { LANDING_CONTENT } from "@/data/landingContent";
import styles from "./Footer.module.css";

const EXPLORE_LINKS = [
  { label: "Masalah", href: "#masalah" },
  { label: "Manfaat", href: "#manfaat" },
  { label: "Gaya Belajar", href: "#gaya-belajar" },
  { label: "Cara Kerja", href: "#cara-kerja" },
];

const STYLE_LINKS = [
  { label: "Visual", href: "#gaya-belajar" },
  { label: "Auditori", href: "#gaya-belajar" },
  { label: "Kinestetik", href: "#gaya-belajar" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brandBlock}>
            <Link
              href="/"
              className={styles.brand}
              aria-label="BelajarPas, kembali ke beranda"
            >
              <svg
                className={styles.logoMark}
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="13" height="13" rx="4" fill="#6D44C6" />
                <rect x="17" y="15" width="13" height="13" rx="4" fill="#8B66D9" />
                <rect x="17" y="4" width="13" height="9" rx="4" fill="#E9DDFB" />
                <circle cx="8.5" cy="23.5" r="4.5" fill="#FACC15" />
              </svg>
              <span className={styles.brandName}>
                {LANDING_CONTENT.footer.brandName}
              </span>
            </Link>
            <p className={styles.description}>
              {LANDING_CONTENT.footer.description}
            </p>
          </div>

          <div className={styles.columns}>
            <div className={styles.column}>
              <h2 className={styles.columnHeading}>Jelajahi</h2>
              <nav className={styles.linkList} aria-label="Jelajahi halaman">
                {EXPLORE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={styles.navLink}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className={styles.column}>
              <h2 className={styles.columnHeading}>Gaya Belajar</h2>
              <nav
                className={styles.linkList}
                aria-label="Kategori gaya belajar"
              >
                {STYLE_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={styles.navLink}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>{LANDING_CONTENT.footer.copyright}</p>
          <p className={styles.note}>
            Kuis Gaya Belajar untuk SMA &amp; Mahasiswa
          </p>
        </div>
      </div>
    </footer>
  );
}
