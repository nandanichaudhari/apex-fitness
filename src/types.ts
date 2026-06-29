export interface Program {
  id: string;
  name: string;
  category: string;
  duration: number; // in minutes
  intensity: number; // 1 to 5
  image: string;
  description: string;
  fullDescription: string;
  trainerName: string;
  trainerPhoto: string;
  scheduleTime: string;
  spotsLeft: number;
}

export interface Trainer {
  id: string;
  name: string;
  nickname: string;
  specialty: string;
  experience: number; // years
  certifications: string[];
  photo: string;
  bio: string;
  socialLinks: {
    instagram?: string;
    youtube?: string;
    tiktok?: string;
  };
  availability: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  accent: string; // e.g., '#00E5FF'
  accentClass: string; // Tailwind class
  features: string[];
  isFeatured?: boolean;
  badgeText?: string;
}

export interface ScheduleBlock {
  id: string;
  className: string;
  category: string;
  trainerName: string;
  day: string; // 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'
  startTime: string; // '06:00', '08:30' etc.
  endTime: string;
  spotsRemaining: number;
  intensity: number;
  color: string;
}

export interface Transformation {
  id: string;
  name: string;
  age: number;
  program: string;
  beforeImage: string;
  afterImage: string;
  stat: string;
  statLabel: string;
  quote: string;
  storyTimeline: {
    start: string;
    milestone: string;
    current: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  rating: number;
  photo: string;
  transformation: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Training' | 'Nutrition' | 'Recovery' | 'Mindset';
  readTime: number; // in minutes
  image: string;
  date: string;
  author: string;
}
