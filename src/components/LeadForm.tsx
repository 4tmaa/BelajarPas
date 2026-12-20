'use client';

import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { validateLeadForm, type LeadFormErrors } from '@/data/validation';
import styles from './LeadForm.module.css';

export interface LeadFormProps {
  onBack: () => void;
  onSubmitValid: (data: { name: string; email: string }) => void;
}

export function LeadForm({ onBack, onSubmitValid }: LeadFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<LeadFormErrors>({});

  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    setName(event.target.value);
    if (errors.name) {
      setErrors((prev) => ({ ...prev, name: undefined }));
    }
  }

  function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateLeadForm({ name, email });

    if (!validation.isValid) {
      setErrors(validation.errors);
      if (validation.errors.name) {
        nameInputRef.current?.focus();
      } else if (validation.errors.email) {
        emailInputRef.current?.focus();
      }
      return;
    }

    setErrors({});
    onSubmitValid(validation.sanitized);
  }

  return (
    <section className={styles.container} aria-labelledby="lead-form-title">
      <div className={styles.header}>
        <h1 id="lead-form-title" className={styles.title}>
          Satu langkah lagi untuk melihat hasilmu
        </h1>
        <p className={styles.subtitle}>
          Masukkan nama dan email kamu agar hasil gaya belajar dan tipsnya
          langsung terbuka.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.fieldGroup}>
          <label htmlFor="lead-name" className={styles.label}>
            Nama
          </label>
          <input
            ref={nameInputRef}
            id="lead-name"
            name="name"
            type="text"
            value={name}
            onChange={handleNameChange}
            maxLength={60}
            autoComplete="name"
            placeholder="Contoh: Raka Pratama"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'lead-name-error' : undefined}
            className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
          />
          {errors.name && (
            <p id="lead-name-error" role="alert" className={styles.errorMessage}>
              {errors.name}
            </p>
          )}
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="lead-email" className={styles.label}>
            Email
          </label>
          <input
            ref={emailInputRef}
            id="lead-email"
            name="email"
            type="email"
            inputMode="email"
            value={email}
            onChange={handleEmailChange}
            maxLength={100}
            autoComplete="email"
            placeholder="Contoh: raka@email.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'lead-email-error' : undefined}
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
          />
          {errors.email && (
            <p id="lead-email-error" role="alert" className={styles.errorMessage}>
              {errors.email}
            </p>
          )}
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={onBack}
            className={styles.backButton}
          >
            Kembali ke Soal 8
          </button>
          <button type="submit" className={styles.submitButton}>
            Lihat Hasil Gaya Belajarku
          </button>
        </div>
      </form>
    </section>
  );
}

export default LeadForm;
