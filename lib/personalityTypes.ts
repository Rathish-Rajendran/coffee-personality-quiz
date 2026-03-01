import { Personality, PersonalityType } from '@/types/quiz';

export const personalities: Record<PersonalityType, Personality> = {
  'bold-adventurer': {
    type: 'bold-adventurer',
    name: 'Bold Adventurer',
    coffee: 'Double Espresso',
    tagline: 'You live for intensity',
    description: "You're fearless, energetic, and always ready for the next challenge.",
    icon: '☕',
  },
  'sweet-enthusiast': {
    type: 'sweet-enthusiast',
    name: 'Sweet Enthusiast',
    coffee: 'Caramel Latte',
    tagline: "Life's too short for bitter",
    description: "You find joy in the simple pleasures and believe everything's better with a little sweetness.",
    icon: '🥤',
  },
  'social-butterfly': {
    type: 'social-butterfly',
    name: 'Social Butterfly',
    coffee: 'Cappuccino',
    tagline: 'Coffee is better with company',
    description: 'You thrive on connections and conversations. Your energy comes from the people around you.',
    icon: '☕',
  },
  'artisan-snob': {
    type: 'artisan-snob',
    name: 'Artisan Snob',
    coffee: 'Pour-Over, Single Origin',
    tagline: 'You know what you like',
    description: 'You appreciate quality, craftsmanship, and the finer details that others might miss.',
    icon: '🫖',
  },
};
