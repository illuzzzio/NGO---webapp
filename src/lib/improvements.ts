
export type Improvement = {
  id: number;
  name: string;
  story: string;
  beforeImage: string;
  afterImage: string;
  dataAiHintBefore: string;
  dataAiHintAfter: string;
};

export const improvements: Improvement[] = [
  {
    id: 1,
    name: 'Milo',
    story: 'Found wandering and scared, Milo was malnourished and shy. With gentle care and proper nutrition, he blossomed into a confident and playful companion.',
    beforeImage: 'https://placehold.co/800x450.png',
    afterImage: 'https://placehold.co/800x450.png',
    dataAiHintBefore: 'sad stray dog',
    dataAiHintAfter: 'happy dog playing',
  },
  {
    id: 2,
    name: 'Bella',
    story: 'Bella was rescued from a neglectful situation with a severe skin condition. Through medical treatment and a lot of love, her beautiful coat grew back, and her trusting spirit returned.',
    beforeImage: 'https://placehold.co/800x450.png',
    afterImage: 'https://placehold.co/800x450.png',
    dataAiHintBefore: 'sick dog',
    dataAiHintAfter: 'healthy fluffy dog',
  },
  {
    id: 3,
    name: 'Charlie',
    story: "Charlie arrived with a broken leg and a broken spirit. After surgery and rehabilitation, he's now a bundle of joy who loves running in the park and chasing balls.",
    beforeImage: 'https://placehold.co/800x450.png',
    afterImage: 'https://placehold.co/800x450.png',
    dataAiHintBefore: 'injured dog',
    dataAiHintAfter: 'dog running grass',
  },
    {
    id: 4,
    name: 'Zoe',
    story: 'Zoe was an anxious and timid dog who had never known a kind hand. With patience and positive training, she has learned to trust people and now loves belly rubs.',
    beforeImage: 'https://placehold.co/800x450.png',
    afterImage: 'https://placehold.co/800x450.png',
    dataAiHintBefore: 'scared dog hiding',
    dataAiHintAfter: 'happy dog smiling',
  },
];
