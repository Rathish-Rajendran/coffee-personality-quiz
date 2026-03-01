'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';
import ResultCard from '@/components/ResultCard';
import { decodeAnswers, calculateResult } from '@/lib/quizLogic';
import { personalities } from '@/lib/personalityTypes';

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const encodedData = searchParams.get('data');

  const answers = decodeAnswers(encodedData);

  if (!answers || answers.length !== 6) {
    router.push('/');
    return null;
  }

  const resultType = calculateResult(answers);
  const personality = personalities[resultType];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <ResultCard personality={personality} />
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <p style={{ color: 'var(--cream-light)' }}>Loading...</p>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  );
}
