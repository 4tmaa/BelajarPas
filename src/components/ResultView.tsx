import Image from 'next/image';
import Link from 'next/link';
import {
  LEARNING_STYLE_PROFILES,
  type LearningStyleKey,
  type QuizResultSummary,
} from '@/data/quizData';
import styles from './ResultView.module.css';

export interface ResultViewProps {
  result: QuizResultSummary;
  onRestart: () => void;
}

const STYLE_ORDER: readonly LearningStyleKey[] = [
  'visual',
  'auditori',
  'kinestetik',
];

const TITLE_CLASS_MAP: Record<LearningStyleKey, string> = {
  visual: styles.titleVisual,
  auditori: styles.titleAuditori,
  kinestetik: styles.titleKinestetik,
};

const LABEL_CLASS_MAP: Record<LearningStyleKey, string> = {
  visual: styles.scoreLabelVisual,
  auditori: styles.scoreLabelAuditori,
  kinestetik: styles.scoreLabelKinestetik,
};

const TRACK_CLASS_MAP: Record<LearningStyleKey, string> = {
  visual: styles.scoreTrackVisual,
  auditori: styles.scoreTrackAuditori,
  kinestetik: styles.scoreTrackKinestetik,
};

const FILL_CLASS_MAP: Record<LearningStyleKey, string> = {
  visual: styles.scoreFillVisual,
  auditori: styles.scoreFillAuditori,
  kinestetik: styles.scoreFillKinestetik,
};

const NUMBER_CLASS_MAP: Record<LearningStyleKey, string> = {
  visual: styles.tipNumberVisual,
  auditori: styles.tipNumberAuditori,
  kinestetik: styles.tipNumberKinestetik,
};

export function ResultView({ result, onRestart }: ResultViewProps) {
  const profile = LEARNING_STYLE_PROFILES[result.primaryStyle];
  const secondaryProfile =
    result.secondaryStyle !== null
      ? LEARNING_STYLE_PROFILES[result.secondaryStyle]
      : null;

  return (
    <section className={styles.container} aria-labelledby="result-style-title">
      <div className={styles.hero}>
        <div className={styles.illustrationWrap}>
          <Image
            src={profile.imageSrc}
            alt={profile.imageAlt}
            width={1024}
            height={1024}
            priority
            sizes="(max-width: 640px) 176px, 216px"
            className={styles.styleIllustration}
          />
        </div>

        <h1
          id="result-style-title"
          className={`${styles.title} ${TITLE_CLASS_MAP[result.primaryStyle]}`}
        >
          {profile.name}
        </h1>

        <p className={styles.tagline}>{profile.tagline}</p>
        <p className={styles.description}>{profile.description}</p>
      </div>

      {secondaryProfile !== null && (
        <aside className={styles.secondaryNote} aria-label="Catatan gaya kombinasi">
          <p className={styles.secondaryTitle}>
            Gaya Belajar Kombinasi dengan {secondaryProfile.name}
          </p>
          <p className={styles.secondaryText}>
            Skor kamu dengan {secondaryProfile.name} seimbang, jadi kamu juga
            nyaman memadukan cara belajarnya sesuai jenis materi yang sedang
            dipelajari.
          </p>
        </aside>
      )}

      <section className={styles.section} aria-labelledby="score-breakdown-title">
        <h2 id="score-breakdown-title" className={styles.sectionTitle}>
          Rincian Skor Gaya Belajarmu
        </h2>

        <div className={styles.scoreList}>
          {STYLE_ORDER.map((key) => {
            const styleProfile = LEARNING_STYLE_PROFILES[key];
            const score = result.scores[key];
            const percentage = result.percentages[key];
            const fillHasValue = percentage > 0;

            return (
              <div key={key} className={styles.scoreItem}>
                <div className={styles.scoreHeader}>
                  <span
                    className={`${styles.scoreLabel} ${LABEL_CLASS_MAP[key]}`}
                  >
                    {styleProfile.name}
                  </span>
                  <span className={styles.scoreValue}>
                    {score}/8 ({percentage}%)
                  </span>
                </div>

                <div
                  className={`${styles.scoreTrack} ${TRACK_CLASS_MAP[key]}`}
                  role="progressbar"
                  aria-label={styleProfile.name}
                  aria-valuenow={percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuetext={`${score} dari 8 jawaban (${percentage}%)`}
                >
                  <div
                    className={`${styles.scoreFill} ${FILL_CLASS_MAP[key]} ${
                      fillHasValue ? styles.scoreFillActive : ''
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="tips-title">
        <h2 id="tips-title" className={styles.sectionTitle}>
          4 Tips Belajar Praktis buat Kamu
        </h2>

        <ol className={styles.tipsList}>
          {profile.tips.map((tip, index) => (
            <li key={tip} className={styles.tipItem}>
              <span
                className={`${styles.tipNumber} ${NUMBER_CLASS_MAP[result.primaryStyle]}`}
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <p className={styles.tipText}>{tip}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className={styles.actions}>
        <button
          type="button"
          onClick={onRestart}
          className={styles.restartButton}
        >
          Ulangi Kuis
        </button>
        <Link href="/" className={styles.homeLink}>
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
}

export default ResultView;
