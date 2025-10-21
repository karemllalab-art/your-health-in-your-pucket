export interface Activity {
  id: number;
  name: string;
  duration: number; // in minutes
}

export interface Meal {
  id: number;
  name: string;
  calories: number;
}

export enum Mood {
  Happy = 'سعيد',
  Neutral = 'عادي',
  Sad = 'حزين',
  Tired = 'متعب',
  Energetic = 'نشيط',
}

export interface Reminder {
    id: number;
    text: string;
    time: string;
}

export interface User {
  username: string;
  email: string;
  password: string; // Note: In a real app, never store passwords in plaintext.
  notifications: boolean;
}

export type Tab = 'dashboard' | 'tracker' | 'recommendations' | 'reminders' | 'settings';