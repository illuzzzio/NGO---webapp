export type Dog = {
  id: number;
  name: string;
  age: string;
  breed: string;
  image: string;
  description: string;
  dataAiHint: string;
};

export const dogs: Dog[] = [
  {
    id: 1,
    name: 'Buddy',
    age: '2 years',
    breed: 'Golden Retriever',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'golden retriever',
    description: 'Buddy is a friendly and energetic Golden Retriever who loves to play fetch and go on long walks. He is great with kids and other dogs.',
  },
  {
    id: 2,
    name: 'Lucy',
    age: '3 years',
    breed: 'Labrador Mix',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'labrador mix',
    description: 'Lucy is a sweet and gentle Labrador mix. She is a bit shy at first but warms up quickly and loves to cuddle. She would do best in a quiet home.',
  },
  {
    id: 3,
    name: 'Max',
    age: '5 years',
    breed: 'German Shepherd',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'german shepherd',
    description: 'Max is a loyal and intelligent German Shepherd. He is very protective of his family and would make a great guard dog. He needs an experienced owner.',
  },
  {
    id: 4,
    name: 'Daisy',
    age: '1 year',
    breed: 'Beagle',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'beagle puppy',
    description: 'Daisy is a curious and playful Beagle puppy. She loves to explore and follow her nose. She is full of energy and needs an active family.',
  },
  {
    id: 5,
    name: 'Rocky',
    age: '4 years',
    breed: 'Boxer',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'boxer dog',
    description: 'Rocky is a goofy and affectionate Boxer. He loves to be the center of attention and will keep you entertained with his silly antics.',
  },
  {
    id: 6,
    name: 'Sadie',
    age: '6 years',
    breed: 'Poodle',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'poodle dog',
    description: 'Sadie is an elegant and smart Poodle. She is very well-behaved and enjoys learning new tricks. She is hypoallergenic and great for people with allergies.',
  },
];
