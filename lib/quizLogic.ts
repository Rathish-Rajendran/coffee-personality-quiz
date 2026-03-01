import { PersonalityType } from '@/types/quiz';

export function calculateResult(answers: PersonalityType[]): PersonalityType {
  const counts: Record<PersonalityType, number> = {
    'bold-adventurer': 0,
    'sweet-enthusiast': 0,
    'social-butterfly': 0,
    'artisan-snob': 0,
  };

  answers.forEach((answer) => counts[answer]++);

  const orderedTypes: PersonalityType[] = [
    'bold-adventurer',
    'sweet-enthusiast',
    'social-butterfly',
    'artisan-snob',
  ];

  let maxType: PersonalityType = 'bold-adventurer';
  let maxCount = 0;

  orderedTypes.forEach((type) => {
    if (counts[type] > maxCount) {
      maxCount = counts[type];
      maxType = type;
    }
  });

  return maxType;
}

export function encodeAnswers(answers: PersonalityType[]): string {
  const shortCodes: Record<PersonalityType, string> = {
    'bold-adventurer': 'b',
    'sweet-enthusiast': 's',
    'social-butterfly': 'o',
    'artisan-snob': 'a',
  };
  return answers.map((a) => shortCodes[a]).join('');
}

export function decodeAnswers(encoded: string | null): PersonalityType[] | null {
  if (!encoded) return null;

  const codeMap: Record<string, PersonalityType> = {
    b: 'bold-adventurer',
    s: 'sweet-enthusiast',
    o: 'social-butterfly',
    a: 'artisan-snob',
  };

  try {
    return encoded.split('').map((c) => {
      if (!(c in codeMap)) throw new Error('Invalid code');
      return codeMap[c];
    });
  } catch {
    return null;
  }
}
