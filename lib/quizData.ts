import { Question } from '@/types/quiz';

export const questions: Question[] = [
  {
    id: 1,
    text: 'If you could have any superpower, what would it be?',
    answers: [
      {
        text: 'Super strength - Power through anything',
        icon: '⚡',
        personalityType: 'bold-adventurer',
      },
      {
        text: 'Conjuring desserts - Life needs more sweetness',
        icon: '🍰',
        personalityType: 'sweet-enthusiast',
      },
      {
        text: 'Mind reading - Understanding people is everything',
        icon: '💬',
        personalityType: 'social-butterfly',
      },
      {
        text: 'Perfect memory - Never forget a beautiful moment',
        icon: '🎨',
        personalityType: 'artisan-snob',
      },
    ],
  },
  {
    id: 2,
    text: "What's your ideal Saturday morning?",
    answers: [
      {
        text: 'Early run then tackle my to-do list',
        icon: '🏃',
        personalityType: 'bold-adventurer',
      },
      {
        text: 'Sleeping in, then brunch with pancakes',
        icon: '🥞',
        personalityType: 'sweet-enthusiast',
      },
      {
        text: 'Coffee shop hangout with friends',
        icon: '☕',
        personalityType: 'social-butterfly',
      },
      {
        text: 'Quiet reading with artisan pastry',
        icon: '📚',
        personalityType: 'artisan-snob',
      },
    ],
  },
  {
    id: 3,
    text: 'Pick a Netflix show:',
    answers: [
      {
        text: 'Action thriller - Edge of my seat',
        icon: '🎬',
        personalityType: 'bold-adventurer',
      },
      {
        text: 'Rom-com - Feel-good vibes',
        icon: '💕',
        personalityType: 'sweet-enthusiast',
      },
      {
        text: 'Reality TV - Love the drama and connections',
        icon: '📺',
        personalityType: 'social-butterfly',
      },
      {
        text: 'Prestige drama - Complex storytelling',
        icon: '🎭',
        personalityType: 'artisan-snob',
      },
    ],
  },
  {
    id: 4,
    text: 'If you were a color, you\'d be:',
    answers: [
      {
        text: 'Bold red - Intense and passionate',
        icon: '🔴',
        personalityType: 'bold-adventurer',
      },
      {
        text: 'Soft pink - Warm and sweet',
        icon: '🌸',
        personalityType: 'sweet-enthusiast',
      },
      {
        text: 'Bright yellow - Sunny and social',
        icon: '🌈',
        personalityType: 'social-butterfly',
      },
      {
        text: 'Deep charcoal - Sophisticated and refined',
        icon: '🖤',
        personalityType: 'artisan-snob',
      },
    ],
  },
  {
    id: 5,
    text: 'Your travel style:',
    answers: [
      {
        text: 'Adventure sports and hiking',
        icon: '🧗',
        personalityType: 'bold-adventurer',
      },
      {
        text: 'Beach resort with spa treatments',
        icon: '🏖️',
        personalityType: 'sweet-enthusiast',
      },
      {
        text: 'City tours and meeting locals',
        icon: '🎉',
        personalityType: 'social-butterfly',
      },
      {
        text: 'Wine country, food tours, museums',
        icon: '🍷',
        personalityType: 'artisan-snob',
      },
    ],
  },
  {
    id: 6,
    text: 'Desert island essential:',
    answers: [
      {
        text: "Survival knife - I'll figure it out",
        icon: '🔪',
        personalityType: 'bold-adventurer',
      },
      {
        text: 'Unlimited chocolate - Need my comfort',
        icon: '🍫',
        personalityType: 'sweet-enthusiast',
      },
      {
        text: 'Working phone - Must stay connected',
        icon: '📱',
        personalityType: 'social-butterfly',
      },
      {
        text: 'Rare first-edition book - Quality over quantity',
        icon: '📖',
        personalityType: 'artisan-snob',
      },
    ],
  },
];
