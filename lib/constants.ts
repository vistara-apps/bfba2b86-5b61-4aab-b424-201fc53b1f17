export const POMODORO_DURATIONS = {
  WORK: 25 * 60, // 25 minutes in seconds
  SHORT_BREAK: 5 * 60, // 5 minutes in seconds
  LONG_BREAK: 15 * 60, // 15 minutes in seconds
} as const;

export const TASK_PRIORITIES = {
  low: { color: 'text-green-400', bg: 'bg-green-400/10' },
  medium: { color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  high: { color: 'text-red-400', bg: 'bg-red-400/10' },
} as const;

export const COURSE_CATEGORIES = [
  'DeFi',
  'NFTs',
  'Smart Contracts',
  'Web3 Development',
  'Blockchain Fundamentals',
  'Trading',
  'Security',
  'DAOs',
] as const;

export const CREDENTIAL_TYPES = {
  course_completion: {
    title: 'Course Completion',
    description: 'Successfully completed a full course',
    icon: '🎓',
  },
  module_completion: {
    title: 'Module Mastery',
    description: 'Completed a course module',
    icon: '📚',
  },
  skill_badge: {
    title: 'Skill Badge',
    description: 'Demonstrated proficiency in a specific skill',
    icon: '🏆',
  },
  community_contribution: {
    title: 'Community Contributor',
    description: 'Made valuable contributions to the community',
    icon: '🤝',
  },
} as const;

// Payment Configuration
export const PAYMENT_CONFIG = {
  USDC_CONTRACT_ADDRESS: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', // Native USDC on Base
  COURSE_PRICES: {
    '1': 10, // DeFi Fundamentals - 10 USDC
    '2': 25, // Smart Contract Development - 25 USDC
    '3': 15, // NFT Creation & Trading - 15 USDC
  },
  PAYMENT_GATEWAY_URL: process.env.NEXT_PUBLIC_PAYMENT_GATEWAY_URL || 'https://api.x402.dev',
} as const;

export const SAMPLE_COURSES = [
  {
    courseId: '1',
    title: 'DeFi Fundamentals',
    description: 'Learn the basics of Decentralized Finance',
    creatorId: 'teacher1',
    modules: [],
    totalTasks: 12,
    difficulty: 'Beginner' as const,
    category: 'DeFi',
    estimatedHours: 8,
    price: 10, // USDC
  },
  {
    courseId: '2',
    title: 'Smart Contract Development',
    description: 'Build and deploy smart contracts on Base',
    creatorId: 'teacher1',
    modules: [],
    totalTasks: 20,
    difficulty: 'Intermediate' as const,
    category: 'Smart Contracts',
    estimatedHours: 15,
    price: 25, // USDC
  },
  {
    courseId: '3',
    title: 'NFT Creation & Trading',
    description: 'Create, mint, and trade NFTs',
    creatorId: 'teacher2',
    modules: [],
    totalTasks: 8,
    difficulty: 'Beginner' as const,
    category: 'NFTs',
    estimatedHours: 6,
    price: 15, // USDC
  },
];
