export type MoodCategory = 'Sports' | 'Food' | 'Outdoors';

export type NavTab = 'explore' | 'my-plans' | 'notifications' | 'profile';

export interface Activity {
  id: string;
  title: string;
  mood: MoodCategory;
  image: string;
  date: string;
  time: string;
  location: string;
  neighborhood: string;
  distanceMiles: number;
  vibeTags: string[];
  spotsTotal: number;
  spotsTaken: number;
  hostName: string;
  hostInitials: string;
  hostColor: string;
  description: string;
  whatToBring: string;
  isUserHost?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timeAgo: string;
  unread: boolean;
  activityId?: string;
  accent: 'pink' | 'marigold' | 'mint';
}

export interface UserProfile {
  name: string;
  handle: string;
  neighborhood: string;
  bio: string;
  favoriteMoods: MoodCategory[];
}
