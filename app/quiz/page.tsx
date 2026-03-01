'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import QuizQuestion from '@/components/QuizQuestion';
import ProgressBar from '@/components/ProgressBar';
import { questions } from '@/lib/quizData';
import { PersonalityType } from '@/types/quiz';
import { encodeAnswers } from '@/lib/quizLogic';

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<PersonalityType[]>([]);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  const handleAnswer = (personalityType: PersonalityType) => {
    const newAnswers = [...answers, personalityType];
    setAnswers(newAnswers);

    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      const encodedData = encodeAnswers(newAnswers);
      router.push(`/results?data=${encodedData}`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-3xl">
        <ProgressBar current={currentQuestionIndex + 1} total={totalQuestions} />
        <QuizQuestion question={currentQuestion} onAnswer={handleAnswer} />
      </div>
    </div>
  );
}
