import type { Pooja, Festival, Mantra, Temple } from './types';

export const dailyPoojas: Pooja[] = [
  {
    id: 'pooja-1',
    name: 'Morning Aarti',
    time: '6:00 AM',
    description: 'Begin your day with divine blessings. Includes lighting the lamp and chanting morning prayers.',
  },
  {
    id: 'pooja-2',
    name: 'Hanuman Chalisa Path',
    time: '8:00 AM',
    description: 'A recitation of the Hanuman Chalisa for strength, courage, and protection.',
  },
  {
    id: 'pooja-3',
    name: 'Shiv Abhishek',
    time: '9:00 AM',
    description: 'A ritual bathing of the Shiva Lingam with milk, water, and other sacred items.',
  },
  {
    id: 'pooja-4',
    name: 'Evening Aarti',
    time: '7:00 PM',
    description: 'Conclude your day with gratitude and seek blessings for a peaceful night.',
  },
];

export const festivals: Festival[] = [
  {
    id: 'festival-1',
    name: 'Diwali',
    date: 'November',
    description: 'The festival of lights, celebrating the victory of good over evil. Homes are decorated with lights and Lakshmi Pooja is performed.',
  },
  {
    id: 'festival-2',
    name: 'Navratri',
    date: 'October',
    description: 'A nine-night festival dedicated to the worship of Goddess Durga in her nine forms.',
  },
  {
    id: 'festival-3',
    name: 'Ganesh Chaturthi',
    date: 'September',
    description: 'Celebrates the birth of Lord Ganesha. Idols are brought home and worshipped for several days.',
  },
  {
    id: 'festival-4',
    name: 'Janmashtami',
    date: 'August',
    description: 'The celebration of the birth of Lord Krishna, observed with fasting, prayers, and special sweets.',
  },
];

export const mantras: Mantra[] = [
  {
    id: 'mantra-1',
    name: 'Gayatri Mantra',
    translation: 'A prayer to the Sun deity for the illumination of the intellect.',
    mantra: 'Om Bhur Bhuvah Swah, Tat Savitur Varenyam, Bhargo Devasya Dhimahi, Dhiyo Yo Nah Prachodayat.',
    audioUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
  },
  {
    id: 'mantra-2',
    name: 'Mahamrityunjaya Mantra',
    translation: 'A powerful mantra dedicated to Lord Shiva for healing and protection.',
    mantra: 'Om Tryambakam Yajamahe, Sugandhim Pushtivardhanam, Urvarukamiva Bandhanan, Mrityor Mukshiya Maamritat.',
    audioUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
  },
  {
    id: 'mantra-3',
    name: 'Ganesha Mantra',
    translation: 'Invokes Lord Ganesha to remove obstacles from one\'s path.',
    mantra: 'Om Gam Ganapataye Namaha.',
    audioUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
  },
];

export const temples: Temple[] = [
  {
    id: 'temple-1',
    name: 'Kashi Vishwanath Temple, Varanasi',
    location: 'Varanasi, Uttar Pradesh',
    description: 'One of the most famous Hindu temples dedicated to Lord Shiva, located on the western bank of the holy river Ganga.',
    imageUrl: 'https://placehold.co/600x400.png',
  },
  {
    id: 'temple-2',
    name: 'Vaishno Devi Temple, Katra',
    location: 'Katra, Jammu and Kashmir',
    description: 'A holy pilgrimage destination nestled in the Trikuta Mountains, dedicated to the Goddess Vaishno Devi.',
    imageUrl: 'https://placehold.co/600x400.png',
  },
  {
    id: 'temple-3',
    name: 'Tirupati Balaji Temple, Tirumala',
    location: 'Tirumala, Andhra Pradesh',
    description: 'A landmark Vaishnavite temple dedicated to Venkateswara, a form of Vishnu, who is believed to have appeared here to save mankind.',
    imageUrl: 'https://placehold.co/600x400.png',
  },
];
