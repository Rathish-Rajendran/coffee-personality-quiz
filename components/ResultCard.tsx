'use client';

import { Personality } from '@/types/quiz';
import { useRouter } from 'next/navigation';

interface ResultCardProps {
  personality: Personality;
}

export default function ResultCard({ personality }: ResultCardProps) {
  const router = useRouter();

  const handleRetake = () => {
    router.push('/');
  };

  const handleShare = () => {
    const shareText = `I'm a ${personality.name}! My coffee: ${personality.coffee}`;
    if (navigator.share) {
      navigator.share({
        title: 'My Coffee Personality',
        text: shareText,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(`${shareText} - ${window.location.href}`);
      alert('Result copied to clipboard!');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <div
        className="rounded-3xl p-12 shadow-2xl text-center"
        style={{
          background: 'linear-gradient(135deg, var(--cream-light) 0%, var(--cream-medium) 100%)',
        }}
      >
        <div className="mb-6">
          <div className="text-6xl mb-4">{personality.icon}</div>
          <h1
            className="text-5xl font-normal mb-2"
            style={{ color: 'var(--coffee-dark)' }}
          >
            {personality.name}
          </h1>
          <p
            className="text-2xl italic mb-6"
            style={{ color: 'var(--accent-brown)' }}
          >
            {personality.tagline}
          </p>
        </div>

        <div
          className="rounded-2xl p-8 mb-8"
          style={{
            background: 'linear-gradient(135deg, var(--coffee-lighter) 0%, var(--coffee-light) 100%)',
          }}
        >
          <h2
            className="text-xl font-bold mb-2"
            style={{ color: 'var(--text-dark)' }}
          >
            Your Coffee
          </h2>
          <p
            className="text-3xl font-normal"
            style={{ color: 'var(--coffee-dark)' }}
          >
            {personality.coffee}
          </p>
        </div>

        <p
          className="text-xl mb-10 leading-relaxed"
          style={{ color: 'var(--text-dark)' }}
        >
          {personality.description}
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={handleRetake}
            className="px-8 py-4 rounded-xl text-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            style={{
              background: 'linear-gradient(135deg, var(--coffee-dark) 0%, var(--coffee-medium) 100%)',
              color: 'var(--cream-light)',
              border: 'none',
            }}
          >
            Retake Quiz
          </button>
          <button
            onClick={handleShare}
            className="px-8 py-4 rounded-xl text-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            style={{
              background: 'linear-gradient(135deg, var(--coffee-lighter) 0%, var(--coffee-light) 100%)',
              color: 'var(--text-dark)',
              border: '2px solid var(--coffee-medium)',
            }}
          >
            Share Result
          </button>
        </div>
      </div>
    </div>
  );
}
