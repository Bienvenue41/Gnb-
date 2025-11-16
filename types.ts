export type Page = 'Home' | 'Discover' | 'Upload' | 'Inbox' | 'Profile' | 'Monetization' | 'UserManagement' | 'MtnDeposit' | 'CustomDomain';

export interface User {
  username: string;
  avatar: string;
}

export interface Comment {
  id: number;
  user: User;
  text: string;
}

export interface Video {
  id: number;
  user: User;
  src: string;
  poster: string;
  caption: string;
  song: string;
  likes: number;
  comments: Comment[];
  shares: number;
  views: number;
  downloads: number;
}
