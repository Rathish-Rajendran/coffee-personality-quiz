export type PersonalityType =
  | 'bold-adventurer'
  | 'sweet-enthusiast'
  | 'social-butterfly'
  | 'artisan-snob';

export interface Answer {
  text: string;
  icon: string;
  personalityType: PersonalityType;
}

export interface Question {
  id: number;
  text: string;
  answers: [Answer, Answer, Answer, Answer];
}

export interface Personality {
  type: PersonalityType;
  name: string;
  coffee: string;
  tagline: string;
  description: string;
  icon: string;
}
