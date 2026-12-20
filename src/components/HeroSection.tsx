import Image from 'next/image';
import Link from 'next/link';
import { LANDING_CONTENT } from '@/data/landingContent';
import styles from './HeroSection.module.css';

export function HeroSection() {
  const { hero, header } = LANDING_CONTENT;

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className="container">
        <div className={styles.brandRow}>
          <Link href="/" className={styles.brand} aria-label="BelajarPas - Beranda">
            <svg
              className={styles.brandMark}
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="13" height="13" rx="4" fill="#6D44C6" />
              <rect x="17" y="15" width="13" height="13" rx="4" fill="#8B66D9" />
              <rect x="17" y="4" width="13" height="9" rx="4" fill="#F3EEFC" />
              <circle cx="8.5" cy="23.5" r="4.5" fill="#FACC15" />
            </svg>
            <span className={styles.brandText}>{header.brandName}</span>
          </Link>
        </div>
      </div>
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.content}>
          <h1 id="hero-heading" className={styles.headline}>
            {hero.headline}
          </h1>
          <p className={styles.subheadline}>{hero.subheadline}</p>
          <div className={styles.actions}>
            <Link href={header.homeCtaHref} className={styles.primaryCta}>
              {hero.primaryCta}
            </Link>
            <a href={hero.secondaryHref} className={styles.secondaryCta}>
              {hero.secondaryCta}
            </a>
          </div>
        </div>
        <div className={styles.media}>
          <Image
            src={hero.imageSrc}
            alt={hero.imageAlt}
            width={hero.imageWidth}
            height={hero.imageHeight}
            priority
            fetchPriority="high"
            sizes="(max-width: 859px) 100vw, 520px"
            className={styles.heroImage}
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
