'use client';

import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();

  const handleStart = () => {
    router.push('/quiz');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <div
          className="rounded-3xl p-12 shadow-2xl text-center"
          style={{
            background: 'linear-gradient(135deg, var(--cream-light) 0%, var(--cream-medium) 100%)',
          }}
        >
          <div className="mb-6">
            <div className="text-6xl mb-4">☕</div>
            <h1
              className="text-5xl font-normal italic mb-4"
              style={{ color: 'var(--coffee-dark)' }}
            >
              Discover Your Coffee Soul
            </h1>
          </div>

          <p
            className="text-xl mb-8 leading-relaxed"
            style={{ color: 'var(--text-dark)' }}
          >
            Answer 6 simple questions to discover your coffee personality and get personalized recommendations that match who you are.
          </p>

          <button
            onClick={handleStart}
            className="px-12 py-6 rounded-2xl text-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, var(--coffee-dark) 0%, var(--coffee-medium) 100%)',
              color: 'var(--cream-light)',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Start Quiz
          </button>

          <p
            className="text-sm mt-6"
            style={{ color: 'var(--accent-brown)', opacity: 0.7 }}
          >
            Takes less than 2 minutes
          </p>
        </div>
      </div>
    </div>
  );
}
