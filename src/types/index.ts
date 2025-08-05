export interface User {
  id: number;
  name: string;
  email: string;
  referralCode: string;
  donationsRaised: number;
  rank: number;
  avatar: string;
}

export interface Reward {
  id: number;
  title: string;
  description: string;
  threshold: number;
  unlocked: boolean;
  icon: string;
}

export interface Stats {
  totalRaised: number;
  rank: number;
  totalParticipants: number;
  nextMilestone: number | null;
}

export interface LoginResponse {
  success: boolean;
  user?: User;
  token?: string;
  message?: string;
}