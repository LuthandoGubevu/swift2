export interface GameReview {
  id: string;
  author: string;
  role: 'parent' | 'child' | 'expert';
  rating: number;
  date: string;
  comment: string;
}

export interface Game {
  id: string;
  title: string;
  tagline: string;
  ageRating: '3-5' | '6-8' | '9-12' | '13+';
  platform: ('PC' | 'PlayStation' | 'Xbox' | 'Nintendo Switch' | 'Mobile')[];
  genre: 'Adventure' | 'Racing' | 'Puzzle' | 'Educational' | 'Creative' | 'Sports';
  multiplayer: 'Singleplayer' | 'Multiplayer' | 'Both';
  educationalValue: 'None' | 'Low' | 'Medium' | 'High';
  difficulty: 'Easy' | 'Medium' | 'Challenging';
  rating: number; // star rating e.g., 4.8
  description: string;
  longDescription: string;
  skillsLearned: string[];
  safetyInfo: string;
  parentNotes: string;
  learningBenefits: string[];
  pros: string[];
  cons: string[];
  image: string;
  screenshots: string[];
  reviews: GameReview[];
  trending?: boolean;
  educationalCategory?: 'Coding' | 'Math' | 'Reading' | 'Science' | 'Creative Building' | 'Problem-solving';
}

export interface ParentGuideArticle {
  id: string;
  title: string;
  category: 'Screen Time' | 'Safety' | 'Tips' | 'Benefits';
  readTime: string;
  summary: string;
  content: string[];
  icon: string;
}

export interface ChildProfile {
  name: string;
  age: number;
  interests: string[];
  platforms: string[];
  goals: string[];
}
