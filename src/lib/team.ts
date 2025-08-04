
export type TeamMember = {
  id: number;
  name: string;
  role: string;
  image: string;
  dataAiHint: string;
  bio: string;
};

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Dr. Evelyn Reed',
    role: 'Founder & Head Veterinarian',
    image: 'https://placehold.co/400x400.png',
    dataAiHint: 'female veterinarian portrait',
    bio: 'With over 20 years of experience, Dr. Reed leads our medical team with a deep passion for animal health and welfare.',
  },
  {
    id: 2,
    name: 'Marcus Hayes',
    role: 'Sanctuary Director',
    image: 'https://placehold.co/400x400.png',
    dataAiHint: 'male director portrait',
    bio: 'Marcus oversees all operations, ensuring every dog receives the best care from rescue to adoption.',
  },
  {
    id: 3,
    name: 'Jenna Carter',
    role: 'Adoption Coordinator',
    image: 'https://placehold.co/400x400.png',
    dataAiHint: 'female coordinator portrait',
    bio: 'Jenna is the friendly face who connects our dogs with their forever families, guiding adopters through every step.',
  },
  {
    id: 4,
    name: 'Leo Maxwell',
    role: 'Lead Dog Trainer',
    image: 'https://placehold.co/400x400.png',
    dataAiHint: 'male dog trainer',
    bio: 'Leo specializes in positive reinforcement training, helping our dogs build confidence and good behaviors.',
  },
  {
    id: 5,
    name: 'Sofia Rossi',
    role: 'Volunteer Manager',
    image: 'https://placehold.co/400x400.png',
    dataAiHint: 'female manager portrait',
    bio: 'Sofia coordinates our amazing team of volunteers who are the backbone of our daily operations.',
  },
  {
    id: 6,
    name: 'Ben Collins',
    role: 'Facilities & Caretaker',
    image: 'https://placehold.co/400x400.png',
    dataAiHint: 'male caretaker working',
    bio: 'Ben keeps our sanctuary safe, clean, and comfortable, creating a welcoming environment for our dogs.',
  },
];
