import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  QUIZ_QUESTIONS,
  LEARNING_STYLE_PROFILES,
  isLearningStyleKey,
  calculateLearningStyle,
} from '../src/data/quizData.ts';
import { validateLeadForm } from '../src/data/validation.ts';

describe('QUIZ_QUESTIONS structure', () => {
  it('contains exactly 8 questions with sequential ids 1 to 8', () => {
    assert.equal(QUIZ_QUESTIONS.length, 8);
    assert.deepEqual(
      QUIZ_QUESTIONS.map((q) => q.id),
      [1, 2, 3, 4, 5, 6, 7, 8]
    );
  });

  it('gives each question 3 options A, B, C with 3 distinct learning styles', () => {
    for (const q of QUIZ_QUESTIONS) {
      assert.equal(q.options.length, 3);
      assert.deepEqual(
        q.options.map((opt) => opt.id),
        ['A', 'B', 'C']
      );
      const styles = new Set(q.options.map((opt) => opt.style));
      assert.deepEqual(styles, new Set(['visual', 'auditori', 'kinestetik']));
    }
  });

  it('varies option style order across questions', () => {
    const orders = new Set(
      QUIZ_QUESTIONS.map((q) => q.options.map((opt) => opt.style).join(','))
    );
    assert.ok(orders.size > 1);
  });
});

describe('LEARNING_STYLE_PROFILES structure', () => {
  it('contains visual, auditori, and kinestetik profiles with required metadata', () => {
    const keys = ['visual', 'auditori', 'kinestetik'];
    assert.deepEqual(Object.keys(LEARNING_STYLE_PROFILES).sort(), [...keys].sort());

    for (const key of keys) {
      const profile = LEARNING_STYLE_PROFILES[key];
      assert.equal(profile.key, key);
      assert.equal(profile.tips.length, 4);
      assert.equal(profile.imageSrc, `/images/style-${key}-3d.jpg`);
      assert.equal(profile.imageWidth, 1024);
      assert.equal(profile.imageHeight, 1024);
    }
  });
});

describe('isLearningStyleKey', () => {
  it('returns true for valid learning style keys', () => {
    assert.equal(isLearningStyleKey('visual'), true);
    assert.equal(isLearningStyleKey('auditori'), true);
    assert.equal(isLearningStyleKey('kinestetik'), true);
  });

  it('returns false for invalid values', () => {
    assert.equal(isLearningStyleKey('random'), false);
    assert.equal(isLearningStyleKey('Visual'), false);
    assert.equal(isLearningStyleKey(null), false);
    assert.equal(isLearningStyleKey(undefined), false);
    assert.equal(isLearningStyleKey(123), false);
    assert.equal(isLearningStyleKey({}), false);
  });
});

describe('calculateLearningStyle', () => {
  it('identifies single winner visual with exact percentages', () => {
    const result = calculateLearningStyle([
      'visual',
      'visual',
      'visual',
      'visual',
      'visual',
      'visual',
      'auditori',
      'kinestetik',
    ]);
    assert.equal(result.primaryStyle, 'visual');
    assert.equal(result.secondaryStyle, null);
    assert.deepEqual(result.scores, { visual: 6, auditori: 1, kinestetik: 1 });
    assert.deepEqual(result.percentages, { visual: 75, auditori: 13, kinestetik: 13 });
    assert.equal(result.totalAnswered, 8);
  });

  it('identifies single winner auditori', () => {
    const result = calculateLearningStyle([
      'auditori',
      'auditori',
      'auditori',
      'auditori',
      'auditori',
      'visual',
      'visual',
      'kinestetik',
    ]);
    assert.equal(result.primaryStyle, 'auditori');
    assert.equal(result.secondaryStyle, null);
    assert.deepEqual(result.scores, { visual: 2, auditori: 5, kinestetik: 1 });
    assert.deepEqual(result.percentages, { visual: 25, auditori: 63, kinestetik: 13 });
  });

  it('identifies single winner kinestetik', () => {
    const result = calculateLearningStyle([
      'kinestetik',
      'kinestetik',
      'kinestetik',
      'kinestetik',
      'kinestetik',
      'kinestetik',
      'kinestetik',
      'visual',
    ]);
    assert.equal(result.primaryStyle, 'kinestetik');
    assert.equal(result.secondaryStyle, null);
    assert.deepEqual(result.scores, { visual: 1, auditori: 0, kinestetik: 7 });
    assert.deepEqual(result.percentages, { visual: 13, auditori: 0, kinestetik: 88 });
  });

  it('breaks 4-4-0 tie using answers[0] over answers[2] and sets secondaryStyle', () => {
    const result = calculateLearningStyle([
      'kinestetik',
      'auditori',
      'auditori',
      'kinestetik',
      'auditori',
      'kinestetik',
      'auditori',
      'kinestetik',
    ]);
    assert.equal(result.primaryStyle, 'kinestetik');
    assert.equal(result.secondaryStyle, 'auditori');
    assert.deepEqual(result.scores, { visual: 0, auditori: 4, kinestetik: 4 });
  });

  it('breaks 3-3-2 tie using answers[2] when answers[0] is not tied', () => {
    const result = calculateLearningStyle([
      'visual',
      'auditori',
      'kinestetik',
      'auditori',
      'kinestetik',
      'auditori',
      'kinestetik',
      'visual',
    ]);
    assert.equal(result.primaryStyle, 'kinestetik');
    assert.equal(result.secondaryStyle, 'auditori');
    assert.deepEqual(result.scores, { visual: 2, auditori: 3, kinestetik: 3 });
  });

  it('uses deterministic order visual > auditori > kinestetik when tie-breaker weights match', () => {
    const result = calculateLearningStyle([
      'visual',
      'auditori',
      'visual',
      'kinestetik',
      'auditori',
      'kinestetik',
      'auditori',
      'kinestetik',
    ]);
    assert.equal(result.primaryStyle, 'auditori');
    assert.equal(result.secondaryStyle, 'kinestetik');
    assert.deepEqual(result.scores, { visual: 2, auditori: 3, kinestetik: 3 });
  });

  it('handles empty answers array edge case', () => {
    const result = calculateLearningStyle([]);
    assert.equal(result.totalAnswered, 0);
    assert.deepEqual(result.scores, { visual: 0, auditori: 0, kinestetik: 0 });
    assert.deepEqual(result.percentages, { visual: 0, auditori: 0, kinestetik: 0 });
  });
});

describe('validateLeadForm', () => {
  it('rejects empty name and email', () => {
    const result = validateLeadForm({ name: '', email: '' });
    assert.equal(result.isValid, false);
    assert.ok(result.errors.name);
    assert.ok(result.errors.email);
  });

  it('rejects whitespace-only or single-character name', () => {
    const spacesResult = validateLeadForm({ name: '   ', email: 'budi@email.com' });
    assert.equal(spacesResult.isValid, false);
    assert.ok(spacesResult.errors.name);

    const shortResult = validateLeadForm({ name: 'A', email: 'budi@email.com' });
    assert.equal(shortResult.isValid, false);
    assert.ok(shortResult.errors.name);
  });

  it('rejects name longer than 60 characters', () => {
    const result = validateLeadForm({ name: 'a'.repeat(61), email: 'budi@email.com' });
    assert.equal(result.isValid, false);
    assert.ok(result.errors.name);
  });

  it('rejects invalid email formats and emails longer than 100 characters', () => {
    const invalidEmails = [
      'budiemail.com',
      'budi@',
      'budi santoso@email.com',
      'budi@email.c',
      `${'a'.repeat(92)}@mail.com`,
    ];

    for (const email of invalidEmails) {
      const result = validateLeadForm({ name: 'Budi', email });
      assert.equal(result.isValid, false, `Expected invalid for email: ${email}`);
      assert.ok(result.errors.email, `Expected error message for email: ${email}`);
    }
  });

  it('sanitizes valid name and email with extra spaces and uppercase letters', () => {
    const result = validateLeadForm({
      name: '  Budi Santoso  ',
      email: '  BUDI.S@Kampus.AC.ID  ',
    });
    assert.equal(result.isValid, true);
    assert.equal(result.sanitized.name, 'Budi Santoso');
    assert.equal(result.sanitized.email, 'budi.s@kampus.ac.id');
    assert.deepEqual(result.errors, {});
  });
});
