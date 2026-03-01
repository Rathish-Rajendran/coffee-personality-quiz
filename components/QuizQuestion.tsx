import { Question, PersonalityType } from '@/types/quiz';

interface QuizQuestionProps {
  question: Question;
  onAnswer: (personalityType: PersonalityType) => void;
}

export default function QuizQuestion({ question, onAnswer }: QuizQuestionProps) {
  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <div
        className="rounded-3xl p-12 shadow-2xl"
        style={{
          background: 'linear-gradient(135deg, var(--cream-light) 0%, var(--cream-medium) 100%)',
        }}
      >
        <h2
          className="text-3xl text-center mb-10 font-normal"
          style={{ color: 'var(--accent-brown)' }}
        >
          {question.text}
        </h2>

        <div className="flex flex-col gap-4">
          {question.answers.map((answer, index) => (
            <button
              key={index}
              onClick={() => onAnswer(answer.personalityType)}
              className="rounded-xl p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{
                background: 'linear-gradient(135deg, var(--coffee-lighter) 0%, var(--coffee-light) 100%)',
                border: '2px solid var(--coffee-medium)',
                color: 'var(--text-dark)',
              }}
            >
              <span className="text-2xl mr-4">{answer.icon}</span>
              <span className="text-lg">{answer.text}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
