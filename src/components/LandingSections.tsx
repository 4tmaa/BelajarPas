"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { LANDING_CONTENT } from "@/data/landingContent";
import type {
  BenefitItem,
  DiagramNode,
  LearningStyleKey,
} from "@/data/landingContent";
import styles from "./LandingSections.module.css";

type ConnectorPosition =
  | "top-left"
  | "bottom-left"
  | "top-right"
  | "bottom-right";

const OPTION_SELECTED_CLASS: Record<LearningStyleKey, string> = {
  visual: styles.optionSelectedVisual,
  auditori: styles.optionSelectedAuditori,
  kinestetik: styles.optionSelectedKinestetik,
};

const FEEDBACK_CLASS: Record<LearningStyleKey, string> = {
  visual: styles.feedbackVisual,
  auditori: styles.feedbackAuditori,
  kinestetik: styles.feedbackKinestetik,
};

const TAGLINE_CLASS: Record<LearningStyleKey, string> = {
  visual: styles.taglineVisual,
  auditori: styles.taglineAuditori,
  kinestetik: styles.taglineKinestetik,
};

const NODE_TONE_CLASS: Record<DiagramNode["tone"], string> = {
  blue: styles.toneBlue,
  purple: styles.tonePurple,
  mint: styles.toneMint,
  yellow: styles.toneYellow,
};

const CONNECTOR_CLASS: Record<ConnectorPosition, string> = {
  "top-left": styles.connectorTopLeft,
  "bottom-left": styles.connectorBottomLeft,
  "top-right": styles.connectorTopRight,
  "bottom-right": styles.connectorBottomRight,
};

const CONNECTOR_PATHS: Record<
  ConnectorPosition,
  { curve: string; arrow: string }
> = {
  "top-left": {
    curve: "M2 8 Q34 10 54 38",
    arrow: "M45.5 36.5 L54 38 L52.5 29.5",
  },
  "bottom-left": {
    curve: "M2 44 Q34 42 54 14",
    arrow: "M45.5 15.5 L54 14 L52.5 22.5",
  },
  "top-right": {
    curve: "M58 8 Q26 10 6 38",
    arrow: "M14.5 36.5 L6 38 L7.5 29.5",
  },
  "bottom-right": {
    curve: "M58 44 Q26 42 6 14",
    arrow: "M14.5 15.5 L6 14 L7.5 22.5",
  },
};

function renderProblemIcon(index: number) {
  if (index === 0) {
    return (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <rect x="5" y="4" width="16" height="20" rx="4" fill="#EDE9FE" />
        <rect
          x="7"
          y="3"
          width="16"
          height="20"
          rx="4"
          stroke="#6D44C6"
          strokeWidth="2"
        />
        <rect x="11" y="8" width="8" height="3" rx="1.5" fill="#FACC15" />
        <path
          d="M11 14.5H19M11 18H16"
          stroke="#6D44C6"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 11.5C4 7.91 7.13 5 11 5H17C20.87 5 24 7.91 24 11.5C24 15.09 20.87 18 17 18H13.5L8.5 22V17.6C5.82 16.62 4 14.26 4 11.5Z"
          fill="#FEF3C7"
        />
        <path
          d="M6 12C6 8.69 8.91 6 12.5 6H17.5C21.09 6 24 8.69 24 12C24 15.31 21.09 18 17.5 18H14.2L9.5 21.5V17.75C7.42 16.75 6 14.55 6 12Z"
          stroke="#D97706"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M11 11.5H19M11 14.5H15.5"
          stroke="#D97706"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="14" cy="15.5" r="9" fill="#E0F2FE" />
      <circle cx="14" cy="15.5" r="8.5" stroke="#0284C7" strokeWidth="2" />
      <path
        d="M11 3.5H17M14 11V15.5L17.2 17.4"
        stroke="#0284C7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function renderBenefitIcon(accent: BenefitItem["accent"]) {
  if (accent === "purple") {
    return (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="16" width="6" height="11" rx="2" fill="#EDE9FE" stroke="#6D44C6" strokeWidth="2" />
        <rect x="13" y="10" width="6" height="17" rx="2" fill="#DDD6FE" stroke="#6D44C6" strokeWidth="2" />
        <rect x="22" y="5" width="6" height="22" rx="2" fill="#6D44C6" />
      </svg>
    );
  }

  if (accent === "emerald") {
    return (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="5" y="5" width="22" height="22" rx="6" fill="#D1FAE5" />
        <path
          d="M11 16.5L14.5 20L21.5 12.5"
          stroke="#047857"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="11" fill="#FEF3C7" />
      <path
        d="M17.5 8.5L11.5 17H16.5L14.5 23.5L20.5 15H15.5L17.5 8.5Z"
        fill="#D97706"
        stroke="#B45309"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DiagramBlock({
  node,
  position,
}: {
  node: DiagramNode;
  position: ConnectorPosition;
}) {
  const path = CONNECTOR_PATHS[position];

  return (
    <div className={`${styles.diagramNode} ${NODE_TONE_CLASS[node.tone]}`}>
      {node.stepNumber && (
        <span className={styles.nodeBadge}>
          {node.stepNumber}
        </span>
      )}
      <div className={styles.nodeBody}>
        <h3 className={styles.nodeTitle}>{node.title}</h3>
        <p className={styles.nodeDescription}>{node.description}</p>
      </div>
      <svg
        className={`${styles.connectorSvg} ${CONNECTOR_CLASS[position]}`}
        width="60"
        height="52"
        viewBox="0 0 60 52"
        fill="none"
        aria-hidden="true"
      >
        <path
          d={path.curve}
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="4 5"
          strokeLinecap="round"
        />
        <path
          d={path.arrow}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function LandingSections() {
  const {
    problems,
    benefits,
    styles: stylesSection,
    banner,
    howItWorks,
    header,
  } = LANDING_CONTENT;
  const options = problems.phoneMockup.options;

  const [selectedKey, setSelectedKey] = useState<LearningStyleKey>(
    options[0].key
  );
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = options.findIndex((option) => option.key === selectedKey);
  const safeIndex = activeIndex >= 0 ? activeIndex : 0;
  const activeOption = options[safeIndex];

  function handleCycleOption(delta: number) {
    const nextIndex = (safeIndex + delta + options.length) % options.length;
    setSelectedKey(options[nextIndex].key);
  }

  function handleOptionKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex = index;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % options.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + options.length) % options.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = options.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextOption = options[nextIndex];
    setSelectedKey(nextOption.key);
    optionRefs.current[nextIndex]?.focus();
  }

  return (
    <>
      <section
        id="masalah"
        className={styles.problemsSection}
        aria-labelledby="problems-heading"
      >
        <div className="container">
          <div className={styles.problemsGrid}>
            <div className={styles.phoneShowcase}>
              <div className={styles.violetStage} aria-hidden="true" />
              <div className={styles.phoneBezel}>
                <div className={styles.phoneScreen}>
                  <div className={styles.phoneStatusBar} aria-hidden="true">
                    <span className={styles.statusTime}>9:41</span>
                    <span className={styles.dynamicIsland} />
                    <span className={styles.statusIcons}>
                      <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor">
                        <rect x="0" y="6" width="2.5" height="4" rx="0.8" />
                        <rect x="3.8" y="4" width="2.5" height="6" rx="0.8" />
                        <rect x="7.6" y="2" width="2.5" height="8" rx="0.8" />
                        <rect x="11.4" y="0" width="2.5" height="10" rx="0.8" />
                      </svg>
                      <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
                        <rect x="0.75" y="1" width="14.5" height="8" rx="2.2" stroke="currentColor" strokeWidth="1.2" />
                        <rect x="2.25" y="2.5" width="10.5" height="5" rx="1" fill="currentColor" />
                        <rect x="16" y="3.5" width="1.5" height="3" rx="0.7" fill="currentColor" />
                      </svg>
                    </span>
                  </div>
                  <div className={styles.phoneHeaderWrap}>
                    <div className={styles.phoneHeader}>
                      <span className={styles.phoneBrand}>
                        <svg width="16" height="16" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                          <rect x="2" y="4" width="13" height="13" rx="4" fill="#6D44C6" />
                          <rect x="17" y="15" width="13" height="13" rx="4" fill="#8B66D9" />
                          <circle cx="8.5" cy="23.5" r="4.5" fill="#FACC15" />
                        </svg>
                        <span>{header.brandName}</span>
                      </span>
                      <span
                        className={styles.phoneStepCount}
                        aria-label={problems.phoneMockup.stepLabel}
                      >
                        3 / 8
                      </span>
                    </div>
                    <div
                      className={styles.phoneProgressTrack}
                      aria-hidden="true"
                    >
                      <div className={styles.phoneProgressFill} />
                    </div>
                  </div>
                  <p id="phone-quiz-question" className={styles.phoneQuestion}>
                    {problems.phoneMockup.question}
                  </p>
                  <div
                    role="radiogroup"
                    aria-labelledby="phone-quiz-question"
                    className={styles.optionGroup}
                  >
                    {options.map((option, index) => {
                      const isSelected = option.key === activeOption.key;
                      return (
                        <button
                          key={option.key}
                          ref={(el) => {
                            optionRefs.current[index] = el;
                          }}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          tabIndex={isSelected ? 0 : -1}
                          className={`${styles.optionButton} ${
                            isSelected ? OPTION_SELECTED_CLASS[option.key] : ""
                          }`}
                          onClick={() => setSelectedKey(option.key)}
                          onKeyDown={(event) =>
                            handleOptionKeyDown(event, index)
                          }
                        >
                          <span className={styles.optionLetter}>
                            {option.label}
                          </span>
                          <span className={styles.optionText}>
                            {option.text}
                          </span>
                          <span
                            className={styles.optionCheck}
                            aria-hidden="true"
                          >
                            {isSelected && (
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 16 16"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <polyline points="3.5 8.5 6.5 11.5 12.5 5" />
                              </svg>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div
                    role="status"
                    aria-live="polite"
                    className={`${styles.feedbackBox} ${
                      FEEDBACK_CLASS[activeOption.key]
                    }`}
                  >
                    {activeOption.feedback}
                  </div>
                  <div className={styles.phoneNavRow}>
                    <button
                      type="button"
                      className={styles.phonePrevBtn}
                      onClick={() => handleCycleOption(-1)}
                    >
                      Sebelumnya
                    </button>
                    <button
                      type="button"
                      className={styles.phoneNextBtn}
                      onClick={() => handleCycleOption(1)}
                    >
                      Lanjut
                    </button>
                  </div>
                  <div className={styles.homeIndicator} aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className={styles.problemsContent}>
              <h2 id="problems-heading" className={styles.problemsTitle}>
                {problems.title}
              </h2>
              <ul className={styles.problemsList}>
                {problems.items.map((item, index) => (
                  <li key={item.title} className={styles.problemItem}>
                    <span className={styles.problemIcon}>
                      {renderProblemIcon(index)}
                    </span>
                    <div className={styles.problemCopy}>
                      <h3 className={styles.problemItemTitle}>{item.title}</h3>
                      <p className={styles.problemItemDetail}>{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        id="manfaat"
        className={styles.benefitsSection}
        aria-labelledby="benefits-heading"
      >
        <div className="container">
          <div className={styles.sectionHeaderCentered}>
            <h2 id="benefits-heading" className={styles.sectionTitle}>
              {benefits.title}
            </h2>
          </div>

          <div className={styles.benefitsGrid}>
            {benefits.items.map((item) => (
              <div key={item.title} className={styles.benefitItem}>
                <span className={styles.benefitIcon}>
                  {renderBenefitIcon(item.accent)}
                </span>
                <h3 className={styles.benefitTitle}>{item.title}</h3>
                <p className={styles.benefitDesc}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="gaya-belajar"
        className={styles.stylesSection}
        aria-labelledby="styles-heading"
      >
        <div className="container">
          <div className={styles.sectionHeaderCentered}>
            <h2 id="styles-heading" className={styles.sectionTitle}>
              {stylesSection.title}
            </h2>
          </div>

          <div className={styles.stylesGrid}>
            {stylesSection.items.map((item) => (
              <div key={item.key} className={styles.styleItem}>
                <div className={styles.styleImageWrap}>
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    width={item.imageWidth}
                    height={item.imageHeight}
                    sizes="(max-width: 859px) 240px, 260px"
                    className={styles.styleImage}
                  />
                </div>
                <div className={styles.styleContent}>
                  <h3 className={styles.styleName}>{item.name}</h3>
                  <p
                    className={`${styles.styleTagline} ${
                      TAGLINE_CLASS[item.key]
                    }`}
                  >
                    {item.tagline}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="cara-kerja"
        className={styles.howSection}
        aria-labelledby="how-heading"
      >
        <div className="container">
          <div className={styles.sectionHeaderCentered}>
            <h2 id="how-heading" className={styles.sectionTitle}>
              {howItWorks.title}
            </h2>
            <p className={styles.sectionSubtitle}>{howItWorks.subtitle}</p>
          </div>

          <div className={styles.diagramGrid}>
            <div className={styles.diagramCenter}>
              <Image
                src={howItWorks.centerImageSrc}
                alt={howItWorks.centerImageAlt}
                width={howItWorks.centerImageWidth}
                height={howItWorks.centerImageHeight}
                sizes="(max-width: 899px) 170px, 216px"
                className={styles.centerImage}
              />
            </div>

            <div className={styles.diagramColLeft}>
              <DiagramBlock node={howItWorks.leftNodes[0]} position="top-left" />
              <DiagramBlock
                node={howItWorks.leftNodes[1]}
                position="bottom-left"
              />
            </div>

            <div className={styles.diagramColRight}>
              <DiagramBlock
                node={howItWorks.rightNodes[0]}
                position="top-right"
              />
              <DiagramBlock
                node={howItWorks.rightNodes[1]}
                position="bottom-right"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="mulai"
        className={styles.bannerSection}
        aria-labelledby="banner-heading"
      >
        <div className="container">
          <div className={styles.bannerCard}>
            <svg
              className={styles.bannerMotif}
              width="220"
              height="220"
              viewBox="0 0 220 220"
              fill="none"
              aria-hidden="true"
            >
              <rect x="24" y="18" width="76" height="76" rx="20" fill="#FFFFFF" fillOpacity="0.06" />
              <rect x="112" y="106" width="84" height="84" rx="22" fill="#FFFFFF" fillOpacity="0.07" />
              <circle cx="154" cy="56" r="24" fill="#FACC15" fillOpacity="0.18" />
            </svg>
            <div className={styles.bannerCopy}>
              <h2 id="banner-heading" className={styles.bannerTitle}>
                {banner.title}
              </h2>
              <p className={styles.bannerSubtitle}>{banner.subtitle}</p>
            </div>
            <Link href={header.homeCtaHref} className={styles.bannerCta}>
              {banner.ctaLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
