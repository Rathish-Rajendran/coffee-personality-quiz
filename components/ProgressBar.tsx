interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full mb-8">
      <div className="flex justify-between text-sm mb-2" style={{ color: 'var(--cream-light)' }}>
        <span>Question {current} of {total}</span>
        <span>{Math.round(percentage)}%</span>
      </div>
      <div className="w-full h-2 rounded-full" style={{ backgroundColor: 'var(--coffee-medium)' }}>
        <div
          className="h-full rounded-full transition-all duration-400"
          style={{
            width: `${percentage}%`,
            backgroundColor: 'var(--cream-light)',
          }}
        />
      </div>
    </div>
  );
}
