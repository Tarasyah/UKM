export type Question = {
  id: number;
  text: string;
  options: {
    text: string;
    tags: string[];
  }[];
};

export const questions: Question[] = [
  {
    id: 1,
    text: 'When you face a group problem, you tend to:',
    options: [
      { text: 'Take charge and organize a solution', tags: ['leadership', 'management'] },
      { text: 'Brainstorm creative and unconventional ideas', tags: ['creativity', 'art'] },
      { text: 'Encourage teamwork and listen to everyone', tags: ['teamwork', 'social'] },
      { text: 'Find a quiet place to reflect on it', tags: ['spirituality', 'introversion'] },
    ],
  },
  {
    id: 2,
    text: 'Your ideal weekend involves:',
    options: [
      { text: 'Hiking or exploring a new nature trail', tags: ['outdoor', 'adventure', 'nature'] },
      { text: 'Playing a competitive sport with friends', tags: ['sports', 'competition', 'fitness'] },
      { text: 'Attending a concert or art exhibition', tags: ['art', 'music', 'culture'] },
      { text: 'Volunteering for a cause you believe in', tags: ['advocacy', 'community', 'social'] },
    ],
  },
  {
    id: 3,
    text: 'You feel most energized when you are:',
    options: [
      { text: 'Physically active and moving your body', tags: ['fitness', 'sports'] },
      { text: 'Creating something new with your hands or mind', tags: ['creativity', 'art'] },
      { text: 'In a deep, meaningful conversation with others', tags: ['community', 'spirituality'] },
      { text: 'Leading a project towards a successful outcome', tags: ['leadership', 'management'] },
    ],
  },
  {
    id: 4,
    text: 'What kind of challenge excites you most?',
    options: [
      { text: 'A physical challenge, like climbing a peak', tags: ['adventure', 'outdoor', 'fitness'] },
      { text: 'An intellectual challenge, like a debate', tags: ['advocacy', 'governance'] },
      { text: 'A creative challenge, like staging a play', tags: ['performance', 'art', 'creativity'] },
      { text: 'A team challenge, like winning a tournament', tags: ['teamwork', 'competition', 'sports'] },
    ],
  },
  {
    id: 5,
    text: "You'd rather spend an afternoon:",
    options: [
      { text: 'In a library or quiet study group', tags: ['spirituality', 'religious'] },
      { text: 'In a bustling student center meeting new people', tags: ['social', 'community'] },
      { text: 'In a studio, practicing an instrument or painting', tags: ['music', 'art', 'creativity'] },
      { text: 'On a field, training for a match', tags: ['sports', 'fitness'] },
    ],
  },
  {
    id: 6,
    text: '"Making a difference" to you means:',
    options: [
      { text: 'Protecting the environment for future generations', tags: ['environment', 'nature', 'advocacy'] },
      { text: 'Representing and helping your fellow students', tags: ['governance', 'leadership', 'advocacy'] },
      { text: 'Bringing joy to people through performance or art', tags: ['performance', 'art', 'culture'] },
      { text: 'Building a strong and supportive faith community', tags: ['community', 'religious', 'spirituality'] },
    ],
  },
  {
    id: 7,
    text: "What's your preferred way to learn?",
    options: [
      { text: 'Through hands-on experience and action', tags: ['outdoor', 'sports', 'adventure'] },
      { text: 'Through discussion, debate, and planning', tags: ['governance', 'leadership', 'social'] },
      { text: 'Through creative expression and experimentation', tags: ['art', 'creativity', 'performance'] },
      { text: 'Through study, prayer, and reflection', tags: ['religious', 'spirituality'] },
    ],
  },
  {
    id: 8,
    text: 'You are most comfortable:',
    options: [
      { text: 'In a large, energetic crowd', tags: ['social', 'performance'] },
      { text: 'With a small group of close-knit friends', tags: ['community', 'teamwork'] },
      { text: 'Alone with your thoughts and ideas', tags: ['creativity', 'spirituality'] },
      { text: 'Out in the open, surrounded by nature', tags: ['nature', 'outdoor'] },
    ],
  },
  {
    id: 9,
    text: 'When choosing an activity, you prioritize:',
    options: [
      { text: 'The opportunity for personal growth and leadership', tags: ['leadership', 'management'] },
      { text: 'The chance to be physically active', tags: ['fitness', 'sports'] },
      { text: 'The connection with a higher purpose or faith', tags: ['religious', 'spirituality'] },
      { text: 'The thrill of adventure and exploring new places', tags: ['adventure', 'outdoor'] },
    ],
  },
  {
    id: 10,
    text: 'A successful event for you is one where:',
    options: [
      { text: 'Everyone worked together seamlessly as a team', tags: ['teamwork', 'social'] },
      { text: 'A complex plan was executed perfectly', tags: ['management', 'governance'] },
      { text: 'The audience was moved and inspired', tags: ['performance', 'art', 'culture'] },
      { text: 'You feel a strong sense of fellowship and connection', tags: ['community', 'spirituality'] },
    ],
  },
];
