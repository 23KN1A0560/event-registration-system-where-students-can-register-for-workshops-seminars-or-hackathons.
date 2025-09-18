import { Event, User, Registration } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@university.edu',
    name: 'Admin User',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    email: 'student@university.edu',
    name: 'John Smith',
    role: 'student',
    createdAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '3',
    email: 'jane.doe@university.edu',
    name: 'Jane Doe',
    role: 'student',
    createdAt: '2024-01-20T00:00:00Z'
  }
];

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Advanced React Workshop',
    type: 'workshop',
    description: 'Learn advanced React patterns, hooks, and best practices for building scalable applications.',
    date: '2025-02-15',
    time: '9:00 AM - 5:00 PM',
    location: 'Tech Center, Room 301',
    capacity: 30,
    registered: 25,
    price: 0,
    instructor: 'Dr. Sarah Johnson',
    imageUrl: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['React', 'JavaScript', 'Frontend'],
    requirements: ['Basic JavaScript knowledge', 'Laptop with Node.js installed']
  },
  {
    id: '2',
    title: 'AI & Machine Learning Seminar',
    type: 'seminar',
    description: 'Explore the latest developments in artificial intelligence and machine learning applications.',
    date: '2025-02-20',
    time: '2:00 PM - 4:00 PM',
    location: 'Main Auditorium',
    capacity: 100,
    registered: 85,
    price: 0,
    instructor: 'Prof. Michael Chen',
    imageUrl: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['AI', 'Machine Learning', 'Data Science']
  },
  {
    id: '3',
    title: 'Startup Innovation Hackathon',
    type: 'hackathon',
    description: '48-hour hackathon focused on creating innovative solutions for startup challenges.',
    date: '2025-03-01',
    time: '6:00 PM Friday - 6:00 PM Sunday',
    location: 'Innovation Hub',
    capacity: 80,
    registered: 72,
    price: 25,
    instructor: 'Various Industry Mentors',
    imageUrl: 'https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Hackathon', 'Startup', 'Innovation', 'Team Building'],
    requirements: ['Bring your laptop', 'Team formation on-site']
  },
  {
    id: '4',
    title: 'Data Visualization with D3.js',
    type: 'workshop',
    description: 'Master the art of creating interactive data visualizations using D3.js library.',
    date: '2025-02-25',
    time: '1:00 PM - 6:00 PM',
    location: 'Computer Lab B',
    capacity: 25,
    registered: 25,
    price: 15,
    instructor: 'Dr. Emily Rodriguez',
    imageUrl: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['D3.js', 'Data Visualization', 'JavaScript']
  },
  {
    id: '5',
    title: 'Cybersecurity Fundamentals',
    type: 'seminar',
    description: 'Understanding modern cybersecurity threats and protection strategies for businesses.',
    date: '2025-03-05',
    time: '10:00 AM - 12:00 PM',
    location: 'Security Lab',
    capacity: 50,
    registered: 15,
    price: 0,
    instructor: 'James Wilson, CISSP',
    imageUrl: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
    tags: ['Cybersecurity', 'Network Security', 'Privacy']
  }
];

export const mockRegistrations: Registration[] = [
  {
    id: '1',
    eventId: '1',
    userId: '2',
    userName: 'John Smith',
    userEmail: 'student@university.edu',
    registeredAt: '2025-01-10T10:30:00Z',
    status: 'confirmed'
  },
  {
    id: '2',
    eventId: '2',
    userId: '2',
    userName: 'John Smith',
    userEmail: 'student@university.edu',
    registeredAt: '2025-01-12T14:20:00Z',
    status: 'confirmed'
  },
  {
    id: '3',
    eventId: '4',
    userId: '3',
    userName: 'Jane Doe',
    userEmail: 'jane.doe@university.edu',
    registeredAt: '2025-01-15T09:15:00Z',
    status: 'waitlist'
  }
];