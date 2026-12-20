'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import {
  QUIZ_QUESTIONS,
  QUIZ_STORAGE_KEY,
  calculateLearningStyle,
  isLearningStyleKey,
  type LearningStyleKey,
  type QuizResultSummary,
} from '@/data/quizData';
import LeadForm from './LeadForm';
import ResultView from './ResultView';
import styles from './QuizFlow.module.css';

type QuizStep = 'quiz' | 'lead' | 'result';

function createEmptyAnswers(): (LearningStyleKey | null)[] {
  return Array.from({ length: QUIZ_QUESTIONS.length }, () => null);
}

export function QuizFlow() {
  const [step, setStep] = useState<QuizStep>('quiz');
  const [answers, setAnswers] = useState<(LearningStyleKey | null)[]>(createEmptyAnswers);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [result, setResult] = useState<QuizResultSummary | null>(null);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(QUIZ_STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (parsed !== null && typeof parsed === 'object') {
          const record = parsed as Record<string, unknown>;
          if (Array.isArray(record.answers)) {
            const rawAnswers = record.answers;
            const restoredAnswers = QUIZ_QUESTIONS.map((_, idx) => {
              const item = rawAnswers[idx];
              return isLearningStyleKey(item) ? item : null;
            });
            setAnswers(restoredAnswers);
          }
          if (
            typeof record.currentIndex === 'number' &&
            Number.isInteger(record.currentIndex) &&
            record.currentIndex >= 0 &&
            record.currentIndex < QUIZ_QUESTIONS.length
          ) {
            setCurrentIndex(record.currentIndex);
          }
        }
      }
    } catch {
      setAnswers(createEmptyAnswers());
      setCurrentIndex(0);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
    if (step !== 'quiz' && step !== 'lead') {
      return;
    }
    try {
      window.sessionStorage.setItem(
        QUIZ_STORAGE_KEY,
        JSON.stringify({ answers, currentIndex })
      );
    } catch {
      return;
    }
  }, [answers, currentIndex, step, isHydrated]);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedStyle = answers[currentIndex];
  const answeredCount = answers.filter((item) => item !== null).length;
  const progressPercentage = ((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100;
  const isFirstQuestion = currentIndex === 0;
  const isLastQuestion = currentIndex === QUIZ_QUESTIONS.length - 1;

  function handleSelectOption(style: LearningStyleKey) {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = style;
      return next;
    });
  }

  function handleOptionKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    optionIndex: number
  ) {
    const total = currentQuestion.options.length;
    let targetIndex: number | null = null;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      targetIndex = (optionIndex + 1) % total;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      targetIndex = (optionIndex + total - 1) % total;
    } else if (event.key === 'Home') {
      targetIndex = 0;
    } else if (event.key === 'End') {
      targetIndex = total - 1;
    }

    if (targetIndex === null) {
      return;
    }

    event.preventDefault();
    const targetOption = currentQuestion.options[targetIndex];
    if (!targetOption) {
      return;
    }
    handleSelectOption(targetOption.style);
    optionRefs.current[targetIndex]?.focus();
  }

  function handlePrev() {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      window.scrollTo({ top: 0 });
    }
  }

  function handleNext() {
    if (selectedStyle === null) {
      return;
    }
    if (!isLastQuestion) {
      setCurrentIndex((prev) => prev + 1);
      window.scrollTo({ top: 0 });
      return;
    }
    const firstMissingIndex = answers.findIndex((item) => item === null);
    if (firstMissingIndex !== -1) {
      setCurrentIndex(firstMissingIndex);
      window.scrollTo({ top: 0 });
      return;
    }
    setStep('lead');
    window.scrollTo({ top: 0 });
  }

  function handleLeadSubmit() {
    const completedAnswers = answers.filter(isLearningStyleKey);
    const summary = calculateLearningStyle(completedAnswers);
    setResult(summary);
    setStep('result');
    window.scrollTo({ top: 0 });
  }

  function handleRestart() {
    try {
      window.sessionStorage.removeItem(QUIZ_STORAGE_KEY);
    } catch {
      void 0;
    }
    setAnswers(createEmptyAnswers());
    setCurrentIndex(0);
    setResult(null);
    setStep('quiz');
    window.scrollTo({ top: 0 });
  }

  return (
    <div className={styles.shell}>
      <div className={styles.container}>
        <header className={styles.topBar}>
          <Link
            href="/"
            className={styles.brandLink}
            aria-label="BelajarPas, kembali ke beranda"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className={styles.brandLogo}
            >
              <rect x="2" y="4" width="13" height="13" rx="4" fill="#6D44C6" />
              <rect x="17" y="15" width="13" height="13" rx="4" fill="#8B66D9" />
              <rect x="17" y="4" width="13" height="9" rx="4" fill="#F3EEFC" />
              <circle cx="8.5" cy="23.5" r="4.5" fill="#FACC15" />
            </svg>
            <span className={styles.brandText}>BelajarPas</span>
          </Link>

          <Link href="/" className={styles.homeLink}>
            Beranda
          </Link>
        </header>

        {step === 'quiz' && (
          <section aria-labelledby="quiz-question-heading" className={styles.questionSection}>
            <div className={styles.progressSection}>
              <div className={styles.progressMeta}>
                <span className={styles.progressStepText}>
                  Pertanyaan {currentIndex + 1} dari {QUIZ_QUESTIONS.length}
                </span>
                <span className={styles.progressCountText}>
                  {answeredCount}/{QUIZ_QUESTIONS.length} terjawab
                </span>
              </div>
              <div
                className={styles.progressTrack}
                role="progressbar"
                aria-valuemin={1}
                aria-valuemax={QUIZ_QUESTIONS.length}
                aria-valuenow={currentIndex + 1}
                aria-label="Progres pertanyaan kuis"
              >
                <div
                  className={styles.progressFill}
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            <h1 id="quiz-question-heading" className={styles.questionTitle}>
              {currentQuestion.question}
            </h1>

            <div
              role="radiogroup"
              aria-labelledby="quiz-question-heading"
              className={styles.optionGroup}
            >
              {currentQuestion.options.map((option, optionIndex) => {
                const isSelected = selectedStyle === option.style;
                const isTabbable = selectedStyle === null ? optionIndex === 0 : isSelected;

                return (
                  <button
                    key={option.id}
                    ref={(el) => {
                      optionRefs.current[optionIndex] = el;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    tabIndex={isTabbable ? 0 : -1}
                    onClick={() => handleSelectOption(option.style)}
                    onKeyDown={(event) => handleOptionKeyDown(event, optionIndex)}
                    className={`${styles.optionButton} ${isSelected ? styles.optionButtonSelected : ''}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`${styles.optionBadge} ${isSelected ? styles.optionBadgeSelected : ''}`}
                    >
                      {option.id}
                    </span>
                    <span
                      className={`${styles.optionText} ${isSelected ? styles.optionTextSelected : ''}`}
                    >
                      {option.text}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`${styles.optionCheck} ${isSelected ? styles.optionCheckSelected : ''}`}
                    >
                      {isSelected && (
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M3.5 8.5L6.5 11.5L12.5 4.5"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className={`${styles.navRow} ${isFirstQuestion ? styles.navRowSingle : ''}`}>
              {!isFirstQuestion && (
                <button
                  type="button"
                  onClick={handlePrev}
                  className={styles.secondaryButton}
                >
                  Sebelumnya
                </button>
              )}
              <button
                type="button"
                onClick={handleNext}
                disabled={selectedStyle === null}
                className={styles.primaryButton}
              >
                {isLastQuestion ? 'Lanjut ke Hasil' : 'Lanjut'}
              </button>
            </div>
          </section>
        )}

        {step === 'lead' && (
          <LeadForm
            onBack={() => {
              setCurrentIndex(QUIZ_QUESTIONS.length - 1);
              setStep('quiz');
              window.scrollTo({ top: 0 });
            }}
            onSubmitValid={handleLeadSubmit}
          />
        )}

        {step === 'result' && result && (
          <ResultView result={result} onRestart={handleRestart} />
        )}
      </div>
    </div>
  );
}

export default QuizFlow;
