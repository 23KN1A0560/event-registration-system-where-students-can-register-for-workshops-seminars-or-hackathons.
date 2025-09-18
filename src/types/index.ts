export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'admin';
  createdAt: string;
}

export interface Event {
  id: string;
  title: string;
  type: 'workshop' | 'seminar' | 'hackathon';
  description: string;
  date: string;
  time: string;
  location: string;
  capacity: number;
  registered: number;
  price: number;
  instructor: string;
  imageUrl: string;
  tags: string[];
  requirements?: string[];
}

export interface Registration {
  id: string;
  eventId: string;
  userId: string;
  userName: string;
  userEmail: string;
  registeredAt: string;
  status: 'confirmed' | 'waitlist';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}