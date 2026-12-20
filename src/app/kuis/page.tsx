import type { Metadata } from 'next';
import QuizFlow from '@/components/QuizFlow';

export const metadata: Metadata = {
  title: 'Kuis Gaya Belajar | BelajarPas',
  description:
    'Jawab 8 pertanyaan singkat untuk mengetahui gaya belajar Visual, Auditori, atau Kinestetik yang paling pas buat kamu beserta tips praktisnya.',
};

export default function KuisPage() {
  return (
    <main id="main-content">
      <QuizFlow />
    </main>
  );
}
