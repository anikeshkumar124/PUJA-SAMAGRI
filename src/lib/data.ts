
import type { Pooja, Festival, Mantra, Temple, Category, SubCategory, SubSubCategory, Goshala, Prasad, Astrologer, Guide, Consultation, MatrimonyProfile, Reel, Destination, TravelPackage, Booking, CartoonEpisode } from './types';
import { 
  Sparkles, 
  ShoppingBasket, 
  BookUser, 
  HeartHandshake, 
  BookOpen, 
  CalendarDays, 
  Users, 
  ShoppingBag, 
  Gem,
  Sun,
  Flame,
  Star,
  Gift,
  Webhook,
  Flower,
  Leaf,
  Repeat,
  CalendarCheck,
  Clapperboard,
  Book,
  Pen,
  MessageSquare,
  Video,
  Smile,
  Calendar,
  Clock,
  Bell,
  Ticket,
  Users2,
  HelpCircle,
  VideoIcon,
  BookCopy,
  GanttChartSquare,
  Sparkle,
  Crown,
  UserCheck,
  Bot,
  Shirt,
  Sunrise,
  Sunset,
  Shield,
  Home,
  Heart,
  Briefcase,
  GraduationCap,
  Building2,
  HandCoins,
  PartyPopper,
  Zap,
  Package,
  Paintbrush,
  Sprout,
  Box,
  Circle,
  PlayCircle,
  Map,
} from 'lucide-react';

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

// This static festival data is now replaced by the AI generator.
// It's kept here for type reference and potential fallback, but is not actively used by the UI.
export const festivals: Festival[] = [
  {
    id: 'festival-1',
    name: 'Diwali',
    date: 'November',
    fullDate: '2024-11-01',
    gregorianDate: '1 November 2024',
    hinduDate: 'Kartik Amavasya',
    description: 'The festival of lights, celebrating the victory of good over evil.',
    icon: Flame,
    timings: {
        sunrise: '06:33 AM',
        muhurat: '06:00 PM - 08:00 PM',
        rahuKaal: '10:42 AM - 12:05 PM',
        tithiEnd: '03:42 AM, Nov 02',
    },
    details: {
        significance: 'Diwali marks the return of Lord Rama to Ayodhya after 14 years of exile. It symbolizes the victory of light over darkness, good over evil, and knowledge over ignorance.',
        rituals: ['Clean and decorate homes with lights and rangoli.', 'Perform Lakshmi Puja in the evening for prosperity.', 'Light diyas (lamps) and candles.', 'Share sweets and gifts with family and friends.'],
        dos: ['Worship Goddess Lakshmi and Lord Ganesha.', 'Wear new clothes.', 'Keep the main door open to welcome prosperity.'],
        donts: ['Avoid arguments and negativity.', 'Do not use illegal fireworks.', 'Refrain from gambling.'],
        mantra: {
            id: 'mantra-3',
            name: 'Lakshmi Beej Mantra',
            mantra: 'ॐ ह्रीं श्रीं लक्ष्मीभयो नमः॥',
            translation: 'Om Hreem Shreem Lakshmibhayo Namah॥ - Salutations to Goddess Lakshmi.',
            audioUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3', // Placeholder
        }
    }
  },
  {
    id: 'festival-2',
    name: 'Navratri',
    date: 'October',
    fullDate: '2024-10-03',
    gregorianDate: '3-11 October 2024',
    hinduDate: 'Ashwin Shukla Paksha',
    description: 'A nine-night festival dedicated to the worship of Goddess Durga in her nine forms.',
    icon: Crown,
    timings: {
        sunrise: '06:15 AM',
        muhurat: 'Ghatasthapana Muhurat - 06:15 AM to 07:18 AM',
        rahuKaal: '01:30 PM - 03:00 PM',
        tithiEnd: 'Varies daily',
    },
    details: {
        significance: 'Navratri celebrates the victory of Goddess Durga over the demon Mahishasura. Each of the nine days is dedicated to a different form of the Goddess.',
        rituals: ['Perform Ghatasthapana on the first day.', 'Observe fasting, either fully or partially.', 'Worship the nine forms of Durga each day.', 'Perform Kanya Pujan on Ashtami or Navami.'],
        dos: ['Maintain purity and cleanliness.', 'Read Durga Saptashati.', 'Eat satvik food.'],
        donts: ['Avoid consuming onion, garlic, and non-vegetarian food.', 'Do not cut hair or nails.', 'Refrain from using foul language.'],
        mantra: {
            id: 'mantra-4',
            name: 'Durga Mantra',
            mantra: 'ॐ सर्वमंगल मांगल्ये शिवे सर्वार्थ साधिके। शरण्ये त्र्यंबके गौरी नारायणि नमोऽस्तुते॥',
            translation: 'Salutations to the auspicious one who is the source of all auspiciousness, the consort of Shiva, the accomplisher of all desires, the refuge, the three-eyed one, Gauri, Narayani.',
            audioUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3', // Placeholder
        }
    }
  },
];

export const temples: Temple[] = [
  {
    id: 'temple-1',
    name: 'Kashi Vishwanath Temple, Varanasi',
    location: 'Varanasi, Uttar Pradesh',
    description: 'One of the most famous Hindu temples dedicated to Lord Shiva, located on the western bank of the holy river Ganga.',
    imageUrl: 'https://images.unsplash.com/photo-1571563728642-08a1a3tery-a2?q=80&w=600',
  },
  {
    id: 'temple-2',
    name: 'Vaishno Devi Temple, Katra',
    location: 'Katra, Jammu and Kashmir',
    description: 'A holy pilgrimage destination nestled in the Trikuta Mountains, dedicated to the Goddess Vaishno Devi.',
    imageUrl: 'https://images.unsplash.com/photo-1605658142427-9a16f8cab897?q=80&w=600',
  },
  {
    id: 'temple-3',
    name: 'Tirupati Balaji Temple, Tirumala',
    location: 'Tirumala, Andhra Pradesh',
    description: 'A landmark Vaishnavite temple dedicated to Venkateswara, a form of Vishnu, who is believed to have appeared here to save mankind.',
    imageUrl: 'https://images.unsplash.com/photo-1594102604722-13a890d635b2?q=80&w=600',
  },
];

export const prasadItemsByTemple: Record<string, Prasad[]> = {
    'temple-1': [ // Kashi Vishwanath
        { id: 'prasad-kv-1', templeId: 'temple-1', name: 'Dry Fruit Prasad', description: 'A mix of premium dry fruits offered to Lord Shiva.', price: 350, shelfLife: '30 days', imageUrl: 'https://placehold.co/400x400.png' },
        { id: 'prasad-kv-2', templeId: 'temple-1', name: 'Peda Box', description: 'Sweet milk pedas, a favorite offering.', price: 250, shelfLife: '7 days', imageUrl: 'https://placehold.co/400x400.png' },
    ],
    'temple-3': [ // Tirupati
        { id: 'prasad-tb-1', templeId: 'temple-3', name: 'Tirupati Laddu', description: 'The world-famous Srivari Laddu, made with pure ghee.', price: 200, shelfLife: '15 days', imageUrl: 'https://placehold.co/400x400.png' },
        { id: 'prasad-tb-2', templeId: 'temple-3', name: 'Panchamrit Bottle', description: 'A sacred concoction of five pure ingredients.', price: 150, shelfLife: '5 days', imageUrl: 'https://placehold.co/400x400.png' },
        { id: 'prasad-tb-3', templeId: 'temple-3', name: 'Murukku (Janthikalu)', description: 'A savory and crispy snack offered as prasad.', price: 120, shelfLife: '20 days', imageUrl: 'https://placehold.co/400x400.png' },
    ]
};


export const goshalas: Goshala[] = [
    {
        id: 'goshala-1',
        name: 'Vrindavan Gau Dham',
        location: 'Vrindavan, Uttar Pradesh',
        description: 'A sanctuary dedicated to the rescue, rehabilitation, and care of sick, injured, and abandoned cows.',
        imageUrl: 'https://placehold.co/600x400.png',
        cows: 500,
    },
    {
        id: 'goshala-2',
        name: 'Panchavati Goshala',
        location: 'Bengaluru, Karnataka',
        description: 'Focused on preserving native Indian cow breeds and promoting organic farming through cow-based products.',
        imageUrl: 'https://placehold.co/600x400.png',
        cows: 300,
    },
];

export const astrologers: Astrologer[] = [
  {
    id: 'astro_204',
    name: 'Acharya Meera',
    langs: ['Hindi', 'English', 'Marathi'],
    expertise: ['Vedic', 'KP', 'Matchmaking'],
    experience: 12,
    pricePerMin: 35,
    rating: 4.8,
    reviews: 1240,
    online: true,
    imageUrl: 'https://placehold.co/400x400.png',
  },
  {
    id: 'astro_205',
    name: 'Pandit Rajesh',
    langs: ['Hindi', 'Sanskrit'],
    expertise: ['Parashari', 'Vastu'],
    experience: 20,
    pricePerMin: 45,
    rating: 4.9,
    reviews: 2100,
    online: true,
    imageUrl: 'https://placehold.co/400x400.png',
  },
  {
    id: 'astro_206',
    name: 'Vidushi Priya',
    langs: ['English', 'Tamil'],
    expertise: ['Nadi', 'Career'],
    experience: 8,
    pricePerMin: 30,
    rating: 4.7,
    reviews: 850,
    online: false,
    imageUrl: 'https://placehold.co/400x400.png',
  },
];

export const guides: Guide[] = [
    {
      guideId: "priest_102",
      name: "Acharya Rajesh Sharma",
      languages: ["Hindi", "English", "Sanskrit"],
      tradition: "Shaiva",
      experience: 12,
      specialization: ["Vidhi Guidance", "Festival Prep"],
      rating: 4.7,
      reviews: 210,
      fees: { "15": 199, "30": 399, "60": 699 },
      online: true,
      imageUrl: 'https://placehold.co/400x400.png',
    },
    {
      guideId: "priest_103",
      name: "Pandit Suresh Joshi",
      languages: ["Hindi", "Gujarati"],
      tradition: "Vaishnava",
      experience: 25,
      specialization: ["Pooja Walkthrough", "Mantra Help"],
      rating: 4.9,
      reviews: 530,
      fees: { "15": 249, "30": 499, "60": 899 },
      online: false,
      imageUrl: 'https://placehold.co/400x400.png',
    },
     {
      guideId: "priest_104",
      name: "Vidushi Meena Iyer",
      languages: ["Tamil", "English"],
      tradition: "Shakta",
      experience: 8,
      specialization: ["General Q&A", "Festival Prep"],
      rating: 4.8,
      reviews: 150,
      fees: { "15": 180, "30": 350, "60": 650 },
      online: true,
      imageUrl: 'https://placehold.co/400x400.png',
    },
];

export const consultations: Consultation[] = [
  {
    bookingId: "bk_78901",
    guide: {
        id: "priest_102",
        name: "Acharya Rajesh Sharma",
        tradition: "Shaiva",
        imageUrl: "https://placehold.co/400x400.png",
    },
    type: "Pooja Walkthrough",
    dateTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
    duration: 30,
    status: 'upcoming',
    meetingLink: "https://app.domain/meet/bk_78901",
    payment: { amount: 399, status: 'paid' },
  },
  {
    bookingId: "bk_67890",
    guide: {
        id: "priest_104",
        name: "Vidushi Meena Iyer",
        tradition: "Shakta",
        imageUrl: "https://placehold.co/400x400.png",
    },
    type: "Vidhi Doubts",
    dateTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
    duration: 15,
    status: 'completed',
    meetingLink: "https://app.domain/meet/bk_67890",
    payment: { amount: 180, status: 'paid' },
    deliverables: { pdf: "vidhi_notes_67890.pdf", recording: "link.mp4" }
  },
  {
    bookingId: "bk_56789",
    guide: {
        id: "priest_103",
        name: "Pandit Suresh Joshi",
        tradition: "Vaishnava",
        imageUrl: "https://placehold.co/400x400.png",
    },
    type: "Festival Prep",
    dateTime: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days ago
    duration: 60,
    status: 'cancelled',
    meetingLink: "https://app.domain/meet/bk_56789",
    payment: { amount: 899, status: 'paid' },
  }
];


export const guidanceServices = [
    {
        id: 'pooja-walkthrough',
        icon: PlayCircle,
        title: "Pooja Walkthrough",
        description: "Live, step-by-step guidance."
    },
    {
        id: 'vidhi-doubts',
        icon: HelpCircle,
        title: "Vidhi Doubts",
        description: "Clarify rituals & mantras."
    },
    {
        id: 'festival-prep',
        icon: PartyPopper,
        title: "Festival Preparation",
        description: "Prepare for special occasions."
    },
    {
        id: 'mantra-help',
        icon: BookOpen,
        title: "Scripture & Mantra Help",
        description: "Recitation and meaning."
    },
    {
        id: 'general-qa',
        icon: MessageSquare,
        title: "General Spiritual Q&A",
        description: "Seek guidance on any topic."
    }
];

export const matrimonyProfiles: MatrimonyProfile[] = [
    {
        uid: 'mat_1',
        profile: {
            name: 'Aarohi', dob: '1996-05-04', gender: 'female', city: 'Pune', heightCm: 160,
            education: 'MBA', profession: 'Analyst', diet: 'Vegetarian', templeGoing: true, yoga: true,
            photos: ['https://placehold.co/400x600.png'], verified: { phone: true, id: true }
        }
    },
    {
        uid: 'mat_2',
        profile: {
            name: 'Rohan', dob: '1993-02-15', gender: 'male', city: 'Delhi', heightCm: 180,
            education: 'M.Tech', profession: 'Software Engineer', diet: 'Vegetarian', templeGoing: true, yoga: false,
            photos: ['https://placehold.co/400x600.png'], verified: { phone: true, id: false }
        }
    },
    {
        uid: 'mat_3',
        profile: {
            name: 'Priya', dob: '1998-11-20', gender: 'female', city: 'Bengaluru', heightCm: 165,
            education: 'MBBS', profession: 'Doctor', diet: 'Vegetarian', templeGoing: true, yoga: true,
            photos: ['https://placehold.co/400x600.png'], verified: { phone: true, id: true }
        }
    },
    {
        uid: 'mat_4',
        profile: {
            name: 'Siddharth', dob: '1995-07-30', gender: 'male', city: 'Mumbai', heightCm: 178,
            education: 'CA', profession: 'Finance Manager', diet: 'Vegetarian', templeGoing: false, yoga: true,
            photos: ['https://placehold.co/400x600.png'], verified: { phone: true, id: false }
        }
    },
];

export const cartoonEpisodes: CartoonEpisode[] = [
  { id: 'jjc-01', videoId: '-O_-J0fkhg', title: 'The Story of Lord Jagannath\'s Birth', thumbnail: 'https://i.ytimg.com/vi/-O_-J0fkhg/mqdefault.jpg' },
  { id: 'jjc-02', videoId: 'iY41n34-a-k', title: 'The Divine Nabakalebara Ceremony', thumbnail: 'https://i.ytimg.com/vi/iY41n34-a-k/mqdefault.jpg' },
  { id: 'jjc-03', videoId: 'q-F9Q058U6c', title: 'Rath Yatra: The Festival of Chariots', thumbnail: 'https://i.ytimg.com/vi/q-F9Q058U6c/mqdefault.jpg' },
  { id: 'jjc-04', videoId: 'Kz1s4L8rC-A', title: 'The Legend of Kanchi Abhijan', thumbnail: 'https://i.ytimg.com/vi/Kz1s4L8rC-A/mqdefault.jpg' },
  { id: 'jjc-05', videoId: 'h5I5R8n-p9U', title: 'Mahaprasad: The Holy Food of Jagannath', thumbnail: 'https://i.ytimg.com/vi/h5I5R8n-p9U/mqdefault.jpg' },
  { id: 'jjc-06', videoId: 'y-h_sJzH-wA', title: 'The Story of Bhakta Salabega', thumbnail: 'https://i.ytimg.com/vi/y-h_sJzH-wA/mqdefault.jpg' },
];


export const CATEGORIES: Category[] = [
  { id: 'rituals', title: 'Pooja & Rituals', icon: Sparkles },
  { id: 'samagri', title: 'Samagri & Kits', icon: ShoppingBasket },
  { id: 'priests', title: 'Priests & Experts', icon: BookUser },
  { id: 'donations', title: 'Donations & Temple Services', icon: HeartHandshake },
  { id: 'festivals', title: 'Festivals & Calendar', icon: CalendarDays },
  { id: 'matrimony', title: 'Matrimony', icon: HeartHandshake },
  { id: 'travel', title: 'Travel & Darshan', icon: Map },
  { id: 'yoga-meditation', title: 'Yoga & Meditation', icon: Sprout },
  { id: 'learning', title: 'Learning & Content', icon: BookOpen },
  { id: 'community', title: 'Community & Social', icon: Users },
  { id: 'ecommerce', title: 'E-commerce Add-ons', icon: ShoppingBag },
  { id: 'premium', title: 'Premium Features', icon: Gem },
  { id: 'kids-family', title: 'Kids & Family', icon: Users },
  { id: 'ayurveda', title: 'Ayurveda & Wellness', icon: Leaf },
  { id: 'reels', title: 'Reels & Videos', icon: Video },
];

export const SUB_CATEGORIES: Record<string, SubCategory[]> = {
  rituals: [
    { id: 'daily', title: 'Daily Poojas', icon: Sun },
    { id: 'festival', title: 'Festival Poojas', icon: Flame },
    { id: 'special', title: 'Special Poojas', icon: Star },
    { id: 'personal', title: 'Personal Poojas', icon: Gift },
  ],
  samagri: [
    { id: 'kits', title: 'Ready-made Kits', icon: Webhook },
    { id: 'items', title: 'Individual Items', icon: Flower },
    { id: 'eco', title: 'Eco-Friendly', icon: Leaf },
    { id: 'subs', title: 'Subscription Box', icon: Repeat },
  ],
  priests: [
    { id: 'booking', title: 'Book a Pandit', icon: CalendarCheck },
    { id: 'astrology', title: 'Astrology', icon: Clapperboard },
    { id: 'vastu', title: 'Vastu Shastra', icon: Book },
    { id: 'guidance', title: 'Online Guidance', icon: Video },
  ],
  donations: [
    { id: 'temple', title: 'Donate to Temples', icon: HeartHandshake },
    { id: 'annadanam', title: 'Annadanam', icon: Pen },
    { id: 'gau-seva', title: 'Gau Seva', icon: Heart },
    { id: 'hundi', title: 'Hundi/Offerings', icon: Gem },
    { id: 'prasad', title: 'Prasad Delivery', icon: GanttChartSquare },
  ],
  learning: [
    { id: 'guides', title: 'Vidhi Guides', icon: BookOpen },
    { id: 'mantras', title: 'Mantras & Stotras', icon: Sparkle },
    { id: 'blogs', title: 'Blogs & Articles', icon: Pen },
    { id: 'videos', title: 'Video Classes', icon: Video },
    { id: 'kids', title: 'Kids\' Corner', icon: Smile },
  ],
  festivals: [
    { id: 'panchang', title: 'Panchang', icon: Calendar },
    { id: 'list', title: 'Festival List', icon: CalendarDays },
    { id: 'muhurat', title: 'Muhurat Finder', icon: Clock },
    { id: 'reminders', title: 'Reminders', icon: Bell },
  ],
  community: [
    { id: 'forums', title: 'Discussion Forums', icon: Users2 },
    { id: 'qa', title: 'Q&A with Priests', icon: HelpCircle },
    { id: 'group-pooja', title: 'Group Pooja', icon: Users },
    { id: 'darshan', title: 'Live Temple Darshan', icon: VideoIcon },
  ],
  ecommerce: [
    { id: 'books', title: 'Spiritual Books', icon: BookCopy },
    { id: 'idols', title: 'Idols & Yantras', icon: GanttChartSquare },
    { id: 'rudraksha', title: 'Rudraksha & Malas', icon: Sparkle },
    { id: 'ayurveda', title: 'Ayurveda Products', icon: Leaf },
    { id: 'clothing', title: 'Ritual Clothing', icon: Shirt },
  ],
  premium: [
    { id: 'family', title: 'Family Plan', icon: Users },
    { id: 'virtual-priest', title: 'Virtual Priest', icon: UserCheck },
    { id: 'ai-assistant', title: 'AI Vidhi Assistant', icon: Bot },
  ],
  'kids-family': [
    { id: 'games', title: 'Spiritual Games', icon: Smile },
    { id: 'stories', title: 'Storytelling Animations', icon: BookOpen },
    { id: 'mantra-learning', title: 'Fun Mantra Learning', icon: Sparkles },
  ],
  ayurveda: [
    { id: 'consult', title: 'Consult Doctors', icon: UserCheck },
    { id: 'remedies', title: 'Buy Herbal Remedies', icon: ShoppingBasket },
    { id: 'guidance', title: 'Lifestyle Guidance', icon: BookUser },
  ],
  reels: [
    { id: 'shorts', title: 'Spiritual Shorts', icon: Video },
    { id: 'ugc', title: 'User-Generated Content', icon: Users },
    { id: 'sponsored', title: 'Sponsored Reels', icon: Gem },
  ],
};

export const SUB_SUB_CATEGORIES: Record<string, Record<string, SubSubCategory[]>> = {
  rituals: {
    daily: [
      { id: 'morning-aarti', title: 'Morning Aarti', icon: Sunrise, price: '₹501' },
      { id: 'evening-aarti', title: 'Evening Aarti', icon: Sunset, price: '₹501' },
      { id: 'hanuman-chalisa', title: 'Hanuman Chalisa', icon: Shield, price: '₹1100' },
      { id: 'shiv-abhishek', title: 'Shiv Abhishek', icon: Flame, price: '₹2100' },
      { id: 'vishnu-sahasranama', title: 'Vishnu Sahasranama', icon: BookOpen, price: '₹1500' },
    ],
    festival: [
      { id: 'diwali-laxmi', title: 'Diwali Laxmi Pooja', icon: HandCoins, price: '₹5100' },
      { id: 'navratri-durga', title: 'Navratri Durga Pooja', icon: Crown, price: '₹7100' },
      { id: 'ganesh-chaturthi', title: 'Ganesh Chaturthi Pooja', icon: Smile, price: '₹3100' },
      { id: 'janmashtami', title: 'Janmashtami Pooja', icon: Gift, price: '₹2500' },
      { id: 'holi', title: 'Holi Pooja', icon: PartyPopper, price: '₹2100' },
    ],
    special: [
      { id: 'grih-pravesh', title: 'Grih Pravesh', icon: Home, price: '₹8100' },
      { id: 'marriage', title: 'Marriage Rituals', icon: Heart, price: '₹15001' },
      { id: 'navagraha-shanti', title: 'Navagraha Shanti', icon: Star, price: '₹11000' },
      { id: 'rudrabhishek', title: 'Rudrabhishek', icon: Zap, price: '₹5100' },
      { id: 'vastu-shanti', title: 'Vastu Shanti', icon: Building2, price: '₹7500' },
    ],
    personal: [
      { id: 'birthday', title: 'Birthday Pooja', icon: Gift, price: '₹2100' },
      { id: 'career', title: 'Career Success Pooja', icon: Briefcase, price: '₹3100' },
      { id: 'health', title: 'Health & Healing Pooja', icon: Heart, price: '₹4100' },
      { id: 'education', title: 'Education Pooja', icon: GraduationCap, price: '₹2500' },
      { id: 'business', title: 'Business Prosperity Pooja', icon: Building2, price: '₹5100' },
    ],
  },
  samagri: {
    kits: [
      { id: 'diwali-kit', title: 'Diwali Pooja Kit', icon: Package, description: 'Complete kit for Laxmi Pooja.', price: '₹1299', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'diwali kit', rating: 4.8, reviews: 1500, tags: ['BESTSELLER', 'FESTIVAL'] },
      { id: 'navratri-kit', title: 'Navratri Pooja Kit', icon: Package, description: 'All essentials for 9 days of Navratri.', price: '₹1999', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'navratri items', rating: 4.9, reviews: 1200, tags: ['BESTSELLER'] },
      { id: 'satyanarayan-kit', title: 'Satyanarayan Pooja Kit', icon: Package, description: 'Kit for Satyanarayan Katha.', price: '₹999', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'pooja items', rating: 4.6, reviews: 980, tags: [] },
      { id: 'ganesh-kit', title: 'Ganesh Chaturthi Kit', icon: Package, description: 'Everything for Ganesh Pooja.', price: '₹1199', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'ganesh chaturthi', rating: 4.7, reviews: 1100, tags: ['ECO-FRIENDLY'] },
    ],
    items: [
      { id: 'diya', title: 'Diya (Clay/Brass)', icon: Flame, description: 'Set of 12 clay diyas.', price: '₹199', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'clay diya' },
      { id: 'incense', title: 'Incense Sticks', icon: Flame, description: 'Pack of 100 assorted fragrances.', price: '₹249', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'incense sticks' },
      { id: 'kumkum', title: 'Kumkum / Haldi', icon: Paintbrush, description: 'Organic kumkum and haldi powder.', price: '₹149', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'kumkum powder' },
      { id: 'ghee', title: 'Cow Ghee', icon: Gift, description: 'Pure cow ghee for pooja.', price: '₹499', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'ghee jar' },
      { id: 'coconut', title: 'Pooja Coconut', icon: Gem, description: 'Fresh pooja coconut.', price: '₹50', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'coconut' },
    ],
    eco: [
      { id: 'eco-diya', title: 'Biodegradable Diyas', icon: Sprout, description: 'Diyas made from cow dung.', price: '₹299', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'eco friendly diya' },
      { id: 'eco-incense', title: 'Organic Incense', icon: Leaf, description: 'Charcoal-free and natural incense.', price: '₹349', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'organic incense' },
      { id: 'eco-plates', title: 'Recyclable Pooja Plates', icon: Circle, description: 'Plates made from banana leaves.', price: '₹199', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'leaf plate' },
    ],
    subs: [
      { id: 'monthly-box', title: 'Monthly Pooja Box', icon: Box, description: 'Essentials for daily pooja delivered monthly.', price: '₹799/month', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'subscription box' },
      { id: 'festival-box', title: 'Seasonal Festival Box', icon: Box, description: 'Special items for upcoming festivals.', price: '₹1499/quarter', imageUrl: 'https://placehold.co/400x400.png', imageHint: 'festival box' },
    ]
  }
};

export const destinations: Destination[] = [
    {
      slug: "kedarnath",
      title: "Kedarnath Temple",
      state: "Uttarakhand",
      bestMonths: ["May", "Jun", "Sep", "Oct"],
      about: "One of the twelve Jyotirlingas, the sacred abode of Lord Shiva, nestled in the Himalayas.",
      templeRules: ["No photography inside sanctum", "Satvik food only", "Dress modestly"],
      coords: { lat: 30.735, lng: 79.067 },
      coverUrl: "https://picsum.photos/1200/800"
    },
    {
      slug: "vaishno-devi",
      title: "Vaishno Devi",
      state: "Jammu & Kashmir",
      bestMonths: ["Mar", "Apr", "Sep", "Oct"],
      about: "A holy pilgrimage for the worshippers of Goddess Durga, located in the Trikuta Mountains.",
      templeRules: ["Carry valid ID", "No leather items", "Video recording is prohibited"],
      coords: { lat: 33.030, lng: 74.948 },
      coverUrl: "https://picsum.photos/1200/800"
    },
     {
      slug: "varanasi",
      title: "Varanasi",
      state: "Uttar Pradesh",
      bestMonths: ["Oct", "Nov", "Feb", "Mar"],
      about: "The spiritual capital of India, famous for the Kashi Vishwanath Temple and Ganga Aarti.",
      templeRules: ["Respect local customs", "Photography might be restricted"],
      coords: { lat: 25.317, lng: 82.973 },
      coverUrl: "https://picsum.photos/1200/800"
    }
];

export const travelPackages: TravelPackage[] = [
    {
      id: "pkg_kedar_5d4n",
      destination: "kedarnath",
      name: "Divine Kedarnath Yatra (5D/4N)",
      durationDays: 5,
      startingFrom: 12999,
      inclusions: ["3-Star Hotel Stay", "Daily Satvik Meals", "AC Bus Transport", "Darshan Pass"],
      exclusions: ["Flights to Haridwar", "Helicopter/Pony Charges", "Personal expenses"],
      itinerary: [{ day: 1, title: "Haridwar arrival & Ganga Aarti" }, { day: 2, title: "Drive to Gaurikund" }, {day: 3, title: "Trek to Kedarnath & Darshan"}, {day: 4, title: "Return to Gaurikund"}, {day: 5, title: "Drive back to Haridwar"}],
      options: { stay: ["Dharamshala", "2-Star", "3-Star"] },
      addons: [{ id: "vip_darshan", name: "VIP Darshan", price: 1500 }, { id: "palki", name: "Palki Service", price: 5000 }],
      operator: { id: "op_001", name: "Shiv Yatra Pvt Ltd", verified: true },
      rating: 4.8,
      imageUrl: "https://picsum.photos/800/600"
    },
    {
      id: "pkg_vaishno_3d2n",
      destination: "vaishno-devi",
      name: "Vaishno Devi Darshan (3D/2N)",
      durationDays: 3,
      startingFrom: 7999,
      inclusions: ["Hotel in Katra", "Breakfast & Dinner", "Helicopter Tickets (to & fro)", "Yatra Slip"],
      exclusions: ["Flights to Jammu", "Pony/Palki services", "Lunch"],
      itinerary: [{ day: 1, title: "Jammu arrival, transfer to Katra" }, { day: 2, title: "Helicopter to Sanjichhat & Darshan" }, {day: 3, title: "Departure from Jammu"}],
      options: { stay: ["Budget Hotel", "3-Star", "4-Star"] },
      addons: [{ id: "special_aarti", name: "Attka Aarti", price: 2100 }],
      operator: { id: "op_002", name: "Mata Darshan Tours", verified: true },
      rating: 4.9,
      imageUrl: "https://picsum.photos/800/600"
    },
    {
      id: "pkg_varanasi_2d1n",
      destination: "varanasi",
      name: "Varanasi Spiritual Weekend",
      durationDays: 2,
      startingFrom: 4999,
      inclusions: ["Hotel near Ghats", "Breakfast", "Guided Temple Tour", "Evening Ganga Aarti by boat"],
      exclusions: ["Train/Flight tickets", "Pooja fees", "Lunches/Dinners"],
      itinerary: [{ day: 1, title: "Arrival, Sarnath tour & Ganga Aarti" }, { day: 2, title: "Morning boat ride, Temple tour & departure" }],
      options: { stay: ["Guesthouse", "3-Star Hotel", "Heritage Hotel"] },
      addons: [{ id: "special_pooja_kashi", name: "Special Pooja at Kashi Vishwanath", price: 2500 }],
      operator: { id: "op_003", name: "Ganga Journeys", verified: false },
      rating: 4.5,
      imageUrl: "https://picsum.photos/800/600"
    }
];

export const bookings: Booking[] = [
    {
      bookingId: "trv_2025_00123",
      packageId: "pkg_kedar_5d4n",
      userId: "usr_77",
      dates: { start: "2025-09-10", end: "2025-09-14" },
      travelers: [{ name: "Arjun Sharma", age: 29, idType: "Aadhaar" }],
      choices: { transport: "Bus", stay: "3-Star", addons: ["vip_darshan"] },
      amount: { base: 12999, addons: 1500, tax: 2610, total: 17109 },
      payment: { mode: "UPI", status: "paid", txnId: "rzp_abc123" },
      status: "confirmed",
      qrPass: "/qr/trv_2025_00123.png"
    }
];

export const mantras: Mantra[] = [
  {
    id: 'mantra-1',
    name: 'Gayatri Mantra',
    mantra: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात् ॥',
    translation: 'We meditate on the glory of the Creator; Who has created the Universe; Who is worthy of Worship; Who is the embodiment of Knowledge and Light; Who is the remover of all Sin and Ignorance; May He enlighten our Intellect.',
    audioUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3', // Placeholder
  },
  {
    id: 'mantra-2',
    name: 'Maha Mrityunjaya Mantra',
    mantra: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् । उर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय मामृतात् ॥',
    translation: 'We worship the Three-eyed Lord who is fragrant and who nourishes and nurtures all beings. As is the ripened cucumber freed from its bondage, may He liberate us from death for the sake of immortality.',
    audioUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3', // Placeholder
  },
];
