
import type { Pooja, Festival, Mantra, Temple, Category, SubCategory, SubSubCategory, Goshala, Prasad, Astrologer, Guide, Consultation, MatrimonyProfile, Reel, Destination, TravelPackage, Booking, CartoonEpisode, Scripture, AudioVideoContent, Course, LearningContent, YogaPractice, YogaCourse, LiveClass, Retreat, MeditationTool, AyurvedaKit } from './types';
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
  Wind,
  Waves,
  Feather,
  Mic2,
  Music,
  Bone,
  UtensilsCrossed,
  Flower2 as SkinBeautyIcon,
  User as HairScalpIcon,
  BrainCircuit,
  Droplets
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
  { id: 'jjc-01', videoId: '-O_-J0fkhg', title: 'The Story of Lord Jagannath\'s Birth', thumbnail: 'https://i.ytimg.com/vi/-O_-J0fkhg/mqdefault.jpg', description: 'Discover the divine story of how Lord Jagannath, Balabhadra, and Subhadra appeared in their unique forms.' },
  { id: 'jjc-02', videoId: 'iY41n34-a-k', title: 'The Divine Nabakalebara Ceremony', thumbnail: 'https://i.ytimg.com/vi/iY41n34-a-k/mqdefault.jpg', description: 'Learn about the sacred ritual of Nabakalebara, the recreation of the deities, which happens once in many years.' },
  { id: 'jjc-03', videoId: 'q-F9Q058U6c', title: 'Rath Yatra: The Festival of Chariots', thumbnail: 'https://i.ytimg.com/vi/q-F9Q058U6c/mqdefault.jpg', description: 'Experience the world-famous Rath Yatra, where the deities travel to their aunt\'s temple on grand chariots.' },
];


export const CATEGORIES: Category[] = [
  { id: 'rituals', title: 'Pooja & Rituals', icon: Sparkles },
  { id: 'samagri', title: 'Samagri & Kits', icon: ShoppingBasket },
  { id: 'priests', title: 'Priests & Experts', icon: BookUser },
  { id: 'donations', title: 'Donations & Temple Services', icon: HeartHandshake },
  { id: 'festivals', title: 'Festivals & Calendar', icon: CalendarDays },
  { id: 'learning', title: 'Learning & Content', icon: BookOpen },
  { id: 'matrimony', title: 'Matrimony', icon: HeartHandshake },
  { id: 'travel', title: 'Travel & Darshan', icon: Map },
  { id: 'yoga-meditation', title: 'Yoga & Meditation', icon: Sprout },
  { id: 'kids-family', title: 'Kids & Family', icon: Users },
  { id: 'ayurveda', title: 'Ayurveda & Wellness', icon: Leaf },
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
      { id: 'morning-aarti', title: 'Morning Aarti', icon: Sunrise, price: '₹501', duration: 'Approx. 20 mins' },
      { id: 'evening-aarti', title: 'Evening Aarti', icon: Sunset, price: '₹501', duration: 'Approx. 20 mins' },
      { id: 'hanuman-chalisa', title: 'Hanuman Chalisa', icon: Shield, price: '₹1100', duration: 'Approx. 45 mins' },
      { id: 'shiv-abhishek', title: 'Shiv Abhishek', icon: Flame, price: '₹2100', duration: 'Approx. 1 hour' },
      { id: 'vishnu-sahasranama', title: 'Vishnu Sahasranama', icon: BookOpen, price: '₹1500', duration: 'Approx. 1.5 hours' },
    ],
    festival: [
      { id: 'diwali-laxmi', title: 'Diwali Laxmi Pooja', icon: HandCoins, price: '₹5100', duration: 'Approx. 2.5 hours' },
      { id: 'navratri-durga', title: 'Navratri Durga Pooja', icon: Crown, price: '₹7100', duration: 'Approx. 3 hours' },
      { id: 'ganesh-chaturthi', title: 'Ganesh Chaturthi Pooja', icon: Smile, price: '₹3100', duration: 'Approx. 1.5 hours' },
      { id: 'janmashtami', title: 'Janmashtami Pooja', icon: Gift, price: '₹2500', duration: 'Approx. 2 hours' },
      { id: 'holi', title: 'Holi Pooja', icon: PartyPopper, price: '₹2100', duration: 'Approx. 1 hour' },
    ],
    special: [
      { id: 'grih-pravesh', title: 'Grih Pravesh', icon: Home, price: '₹8100', duration: 'Approx. 3-4 hours' },
      { id: 'marriage', title: 'Marriage Rituals', icon: Heart, price: '₹15001', duration: 'Varies' },
      { id: 'navagraha-shanti', title: 'Navagraha Shanti', icon: Star, price: '₹11000', duration: 'Approx. 4 hours' },
      { id: 'rudrabhishek', title: 'Rudrabhishek', icon: Zap, price: '₹5100', duration: 'Approx. 2 hours' },
      { id: 'vastu-shanti', title: 'Vastu Shanti', icon: Building2, price: '₹7500', duration: 'Approx. 3 hours' },
    ],
    personal: [
      { id: 'birthday', title: 'Birthday Pooja', icon: Gift, price: '₹2100', duration: 'Approx. 1 hour' },
      { id: 'career', title: 'Career Success Pooja', icon: Briefcase, price: '₹3100', duration: 'Approx. 1.5 hours' },
      { id: 'health', title: 'Health & Healing Pooja', icon: Heart, price: '₹4100', duration: 'Approx. 2 hours' },
      { id: 'education', title: 'Education Pooja', icon: GraduationCap, price: '₹2500', duration: 'Approx. 1.5 hours' },
      { id: 'business', title: 'Business Prosperity Pooja', icon: Building2, price: '₹5100', duration: 'Approx. 2.5 hours' },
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

export const samagriByPoojaId: Record<string, string[]> = {
  'shiv-abhishek': [
    "Shiva Lingam", "Water (Gangajal)", "Milk", "Curd", "Ghee", "Honey", "Sugar", "Sandalwood Paste", "Bael (Bilva) Leaves", "Dhatura Flowers", "Akshat (Rice)", "Incense Sticks", "Diya (Lamp)", "Fruits", "Sweets (Prasad)"
  ],
  'morning-aarti': [
    "Diya (Lamp)", "Ghee or Oil", "Cotton Wicks", "Camphor (Kapur)", "Incense Sticks (Agarbatti)", "Flowers", "Bell (Ghanti)", "Matchbox"
  ],
  'hanuman-chalisa': [
    "Hanuman Idol or Photo", "Red Cloth", "Diya with Ghee", "Incense Sticks", "Flowers (preferably red)", "Sindoor (Vermilion)", "Sweets (Boondi or Ladoo)", "Tulsi Leaves"
  ],
  'evening-aarti': [
    "Diya (Lamp)", "Ghee or Oil", "Cotton Wicks", "Camphor (Kapur)", "Incense Sticks (Agarbatti)", "Flowers", "Bell (Ghanti)", "Matchbox"
  ],
  'vishnu-sahasranama': [
    "Vishnu Idol or Photo", "Yellow Cloth", "Diya with Ghee", "Yellow Flowers", "Tulsi Leaves", "Fruits", "Sweets (especially yellow ones)"
  ]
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
      difficulty: 'Hard',
      bestTime: 'May-Jun, Sep-Oct',
      highlights: ["Himalayan Views", "Sacred Temple", "Trekking"],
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
      difficulty: 'Moderate',
      bestTime: 'Mar-Oct',
      highlights: ["Helicopter Ride", "Cave Darshan", "Mountain Views"],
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
      difficulty: 'Easy',
      bestTime: 'Oct-Mar',
      highlights: ["Ganga Aarti", "Boat Ride", "Temple Tour"],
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

// New Learning & Content Data
export const learningContent: LearningContent = {
  scriptures: [
    { id: 'gita', title: 'Bhagavad Gita', description: 'The divine discourse between Lord Krishna and Arjuna.', access: 'free', imageUrl: 'https://picsum.photos/400/500', hint: 'gita book' },
    { id: 'ramayana', title: 'Ramayana', description: 'The epic journey of Lord Rama.', access: 'premium', imageUrl: 'https://picsum.photos/400/500', hint: 'ramayana manuscript' },
  ],
  videoAudio: [
    { id: 'bhajan1', title: 'Achyutam Keshavam', type: 'Bhajan', access: 'free', source: 'youtube', sourceId: 'dQw4w9WgXcQ', imageUrl: 'https://picsum.photos/600/400', hint: 'krishna art' },
    { id: 'aarti1', title: 'Ganga Aarti Live', type: 'Live Aarti', access: 'free', source: 'youtube', sourceId: 'dQw4w9WgXcQ', imageUrl: 'https://picsum.photos/600/400', hint: 'ganga aarti' },
    { id: 'podcast1', title: 'Swami Chinmayananda', type: 'Podcast', access: 'premium', source: 'custom', sourceId: 'podcast_123', imageUrl: 'https://picsum.photos/600/400', hint: 'spiritual leader' },
  ],
  courses: [
    { id: 'course_gita', title: 'Basics of Gita', level: 'Beginner', access: 'free', modules: 5, duration: '2 hours', imageUrl: 'https://picsum.photos/600/400', hint: 'ancient scroll' },
    { id: 'course_vedanta', title: 'Intro to Vedanta', level: 'Intermediate', access: 'premium', modules: 10, duration: '5 hours', imageUrl: 'https://picsum.photos/600/400', hint: 'meditation' },
  ],
  kidsFamily: [
    { id: 'kids_gita', title: 'Cartoon Gita', type: 'Animation', access: 'free', episodes: 10, imageUrl: 'https://picsum.photos/600/400', hint: 'krishna cartoon' },
    { id: 'kids_quiz', title: 'Ramayana Quiz', type: 'Quiz', access: 'free', episodes: 5, imageUrl: 'https://picsum.photos/600/400', hint: 'rama cartoon' },
    { id: 'kids_krishna', title: 'Makhan Chor', type: 'Story', access: 'free', episodes: 1, imageUrl: 'https://picsum.photos/600/400', hint: 'baby krishna' },
  ],
};

// YOGA & MEDITATION SEED CONTENT

export const yogaPractices: YogaPractice[] = [
    { id: 'practice_surya_15', type: 'video', title: 'Surya Namaskar – 15 min', durationMin: 15, level: 'Beginner', tags: ['morning', 'yoga', 'flexibility'], mediaUrl: '', thumbnailUrl: 'https://picsum.photos/seed/surya/600/400', isPremium: false, category: 'yoga' },
    { id: 'practice_breath_5', type: 'audio', title: 'Mid-day Stress Relief Breath', durationMin: 5, level: 'All Levels', tags: ['breathwork', 'stress'], mediaUrl: '', thumbnailUrl: 'https://picsum.photos/seed/breath/600/400', isPremium: false, category: 'breathwork' },
    { id: 'practice_meditation_10', type: 'audio', title: 'Evening Mindfulness', durationMin: 10, level: 'All Levels', tags: ['meditation', 'sleep'], mediaUrl: '', thumbnailUrl: 'https://picsum.photos/seed/mindful/600/400', isPremium: false, category: 'meditation' },
];

export const yogaCourses: YogaCourse[] = [
    { id: 'course_surya_7days', title: '7 Days to Learn Surya Namaskar', level: 'Beginner', category: 'beginner', durationDays: 7, isPremium: false, instructor: { name: 'Yogi Adityanath', org: 'Gorakhnath Math' }, syllabus: [], languages: ['en', 'hi'], imageUrl: 'https://picsum.photos/seed/course1/600/400' },
    { id: 'course_meditation_intro', title: 'Intro to Meditation', level: 'Beginner', category: 'beginner', durationDays: 5, isPremium: false, instructor: { name: 'Sadhvi Bhagawati', org: 'Parmarth Niketan' }, syllabus: [], languages: ['en', 'hi'], imageUrl: 'https://picsum.photos/seed/course2/600/400' },
    { id: 'course_chakra_basics', title: 'Chakra Basics', level: 'Intermediate', category: 'advanced', durationDays: 7, isPremium: true, instructor: { name: 'Gurudev Sri Sri', org: 'Art of Living' }, syllabus: [], languages: ['en'], imageUrl: 'https://picsum.photos/seed/course3/600/400' },
];

export const liveClasses: LiveClass[] = [
    { id: 'live_ashtanga_1', title: 'Ashtanga Primary – Led Class', startTimeUtc: '2025-09-05T01:00:00Z', durationMin: 60, priceInr: 199, platform: 'zoom', instructor: { name: 'Kino MacGregor', rating: 4.9, imageUrl: 'https://picsum.photos/seed/kino/100/100' }, isPremiumIncluded: true },
    { id: 'live_bhramari_1', title: 'Bhramari Workshop', startTimeUtc: '2025-09-06T12:30:00Z', durationMin: 45, priceInr: 299, platform: 'youtube', instructor: { name: 'Yogi Ashwini', rating: 4.8, imageUrl: 'https://picsum.photos/seed/ashwini/100/100' }, isPremiumIncluded: false },
    { id: 'live_kartik_1', title: 'Kartik Special Meditation', startTimeUtc: '2025-09-07T02:00:00Z', durationMin: 30, priceInr: 399, platform: 'zoom', instructor: { name: 'Swami Purnachaitanya', rating: 4.9, imageUrl: 'https://picsum.photos/seed/swami/100/100' }, isPremiumIncluded: true },
];

export const retreats: Retreat[] = [
    { id: 'retreat_isha_1', title: 'Isha Yoga Center Weekend', location: { name: 'Isha Foundation', city: 'Coimbatore' }, dates: { start: '2025-10-10', end: '2025-10-12' }, priceInr: 9500, imageUrl: 'https://picsum.photos/seed/isha/600/400' },
    { id: 'retreat_parmarth_1', title: 'Parmarth Niketan 3-Day', location: { name: 'Parmarth Niketan', city: 'Rishikesh' }, dates: { start: '2025-11-01', end: '2025-11-03' }, priceInr: 8999, imageUrl: 'https://picsum.photos/seed/parmarth/600/400' },
    { id: 'retreat_kerala_1', title: 'Kerala Panchakarma 7-Day', location: { name: 'Somatheeram', city: 'Kovalam' }, dates: { start: '2025-12-05', end: '2025-12-12' }, priceInr: 25000, imageUrl: 'https://picsum.photos/seed/kerala/600/400' },
];

export const meditationTools: MeditationTool[] = [
    { id: 'tool_guided', title: 'Guided Meditations', type: 'Guided', icon: Sparkles, description: 'Follow voice-guided sessions for various goals.' },
    { id: 'tool_pranayama', title: 'Pranayama Timers', type: 'Timer', icon: Wind, description: 'Practice various breathing exercises with timers.' },
    { id: 'tool_japa', title: 'Japa Mala Counter', type: 'Timer', icon: Repeat, description: 'A digital mala for your chanting practice.' },
    { id: 'tool_soundscapes', title: 'Soundscapes', type: 'Soundscape', icon: Waves, description: 'Relaxing sounds of nature, bhajans, and flute.' },
];
    
export const ayurvedaKits: Record<string, AyurvedaKit[]> = {
  'bones-joints': [
    {
      "id": "joint-relief-kit", "title": "Joint Relief Kit", "priceINR": 899,
      "shortBenefit": "For arthritis, stiffness, joint pain.",
      "ingredients": ["Yograj Guggulu (60 tabs)", "Mahanarayan Taila (100 ml)", "Turmeric Capsules (30 caps)"],
      "doshaTags": ["Vata↑", "Vata-Pitta"],
      "howToUse": ["Yograj Guggulu: 1 tab, 2× daily after meals with warm water for 8 weeks.", "Turmeric: 1 cap, 1× daily with breakfast.", "Mahanarayan Taila: warm 1–2 tsp, massage joints 10 min; apply warm compress."],
      "routine": ["Sip warm water through the day.", "Evening sesame-oil foot massage 3–5 min.", "Gentle Surya Namaskar."],
      "cautions": ["Gastric ulcers or on anticoagulants: consult practitioner.", "Discontinue before surgery."],
      "imageUrl": "https://picsum.photos/400/400"
    },
    {
      "id": "bone-strength-kit", "title": "Bone Strength Kit", "priceINR": 1199,
      "shortBenefit": "For bone healing & strength.",
      "ingredients": ["Lakshadi Guggulu (60 tabs)", "Hadjod Capsules (30 caps)", "Almond & Sesame mix (250 g)"],
      "doshaTags": ["Vata↑", "All"],
      "howToUse": ["Lakshadi Guggulu: 1 tab, 2× daily after meals.", "Hadjod: 1 cap, 1× daily after breakfast.", "Almond & Sesame mix: 2 tbsp in warm milk at night."],
      "routine": ["15 min morning sunlight.", "Tadasana & Vrikshasana daily.", "Golden milk at bedtime."],
      "cautions": ["Pregnancy/lactation: seek medical advice first."],
      "imageUrl": "https://picsum.photos/400/400"
    }
  ],
  'skin-beauty': [
      {
        "id": "clear-skin-kit", "title": "Clear Skin Kit", "priceINR": 799,
        "shortBenefit": "For acne, pimples, glow.",
        "ingredients": ["Neem Caps (60)", "Khadirarishta (200 ml)", "Herbal Ubtan (100 g)"],
        "doshaTags": ["Pitta↑", "Kapha-Pitta"],
        "howToUse": ["Neem 1 cap morning;", "Khadirarishta 15 ml + equal water after lunch & dinner;", "Ubtan paste 3×/week."],
        "routine": ["Eat bitter greens.", "Get 7–8 h sleep.", "Practice Sheetali pranayama 5 min."],
        "cautions": ["Low BP/diabetics—monitor;", "Avoid during pregnancy."],
        "imageUrl": "https://picsum.photos/400/400"
      },
      {
        "id": "glow-radiance-kit", "title": "Glow & Radiance Kit", "priceINR": 1299,
        "shortBenefit": "For glow & pigmentation.",
        "ingredients": ["Kumkumadi Taila (10 ml)", "Manjistha Churna (50 g)", "Aloe Gel (100 g)"],
        "doshaTags": ["Pitta↑", "All"],
        "howToUse": ["Manjistha ½ tsp at night with warm water;", "Kumkumadi 2–3 drops night facial massage;", "Aloe Gel AM hydrator."],
        "routine": ["Hydrate well.", "Avoid very spicy/oily food.", "Do gentle face yoga."],
        "cautions": ["Patch-test oils;", "Avoid sun immediately after application."],
        "imageUrl": "https://picsum.photos/400/400"
      }
  ],
  'hair-scalp': [
       {
        "id": "anti-hairfall-kit", "title": "Anti-Hairfall Kit", "priceINR": 999,
        "shortBenefit": "For hair fall, dandruff.",
        "ingredients": ["Bhringraj Oil (100 ml)", "Amla Caps (60)", "Hibiscus Powder (100 g)"],
        "doshaTags": ["Pitta↑", "Vata-Pitta"],
        "howToUse": ["Oil massage 3×/week overnight;", "Amla 1 cap 2× daily;", "Hibiscus mask weekly."],
        "routine": ["Sleep early.", "Eat an iron-rich diet.", "Practice Brahmari pranayama 3 min."],
        "cautions": ["Avoid oiling scalp with wounds until healed."],
        "imageUrl": "https://picsum.photos/400/400"
      },
      {
        "id": "healthy-hair-growth-kit", "title": "Healthy Hair Growth Kit", "priceINR": 1499,
        "shortBenefit": "For thinning, premature greying.",
        "ingredients": ["Neelibhringadi Oil (100 ml)", "Brahmi Caps (60)", "Amalaki Rasayana (100 g)"],
        "doshaTags": ["Pitta↑", "All"],
        "howToUse": ["Oil nightly 3×/week;", "Brahmi 1 cap morning;", "Amalaki 1 tsp with honey AM."],
        "routine": ["Reduce heat/spicy foods.", "Use lukewarm water for weekly head-bath."],
        "cautions": ["Monitor with hypotension meds."],
        "imageUrl": "https://picsum.photos/400/400"
      }
  ],
  'respiratory-health': [
      {
        "id": "cold-cough-relief-kit", "title": "Cold & Cough Relief Kit", "priceINR": 749,
        "shortBenefit": "For colds, sore throat, congestion.",
        "ingredients": ["Sitopaladi Churna (50 g)", "Mulethi Powder (100 g)", "Tulsi Drops (30 ml)"],
        "doshaTags": ["Kapha↑", "Vata-Kapha"],
        "howToUse": ["Sitopaladi ¼ tsp + honey 3× daily;", "Mulethi tea 1–2× daily;", "Tulsi 3–5 drops in warm water AM/PM."],
        "routine": ["Steam inhalation with ajwain.", "Avoid cold foods.", "Sleep early."],
        "cautions": ["Limit licorice with hypertension;", "Diabetics watch honey intake."],
        "imageUrl": "https://picsum.photos/400/400"
      },
      {
        "id": "lung-wellness-kit", "title": "Lung Wellness Kit", "priceINR": 1199,
        "shortBenefit": "For weak lungs, recurrent infections.",
        "ingredients": ["Chyawanprash (500 g)", "Vasaka Syrup (200 ml)", "Pippali Caps (60)"],
        "doshaTags": ["Kapha↑", "All"],
        "howToUse": ["Chyawanprash 1 tsp AM;", "Vasaka 10 ml 2× daily;", "Pippali 1 cap after lunch."],
        "routine": ["Anulom-Vilom 5–7 min.", "Brisk walk.", "Morning sun exposure."],
        "cautions": ["Avoid Pippali during pregnancy unless advised."],
        "imageUrl": "https://picsum.photos/400/400"
      }
  ],
  'heart-circulatory': [
       {
        "id": "heart-care-kit", "title": "Heart Care Kit", "priceINR": 999,
        "shortBenefit": "For BP & cholesterol balance.",
        "ingredients": ["Arjuna Caps (60)", "Garlic Pearls (30)", "Pomegranate Extract (100 ml)"],
        "doshaTags": ["Pitta↑", "Kapha-Pitta"],
        "howToUse": ["Arjuna 1 cap 2× daily;", "Garlic 1 pearl with lunch;", "Pom extract 10 ml 1× daily."],
        "routine": ["30-min walk.", "10-min meditation.", "Reduce salt & fried foods."],
        "cautions": ["Consult if on anticoagulants;", "Stop pre-surgery."],
        "imageUrl": "https://picsum.photos/400/400"
      },
      {
        "id": "circulation-booster-kit", "title": "Circulation Booster Kit", "priceINR": 1499,
        "shortBenefit": "For low energy, poor circulation.",
        "ingredients": ["Arjunarishta (200 ml)", "Ashwagandha Caps (60)", "Walnuts (250 g)"],
        "doshaTags": ["Vata-Pitta", "All"],
        "howToUse": ["Arjunarishta 15 ml after meals;", "Ashwagandha 1 cap at bedtime;", "4–6 soaked walnuts daily."],
        "routine": ["Gentle backbends (Bhujangasana).", "Deep nasal breathing."],
        "cautions": ["Monitor with thyroid meds;", "Avoid mixing arishtas with alcohol."],
        "imageUrl": "https://picsum.photos/400/400"
      }
  ],
  'reproductive-health': [
       {
        "id": "womens-wellness-kit", "title": "Women’s Wellness Kit", "priceINR": 1199,
        "shortBenefit": "For cycle balance, fertility support.",
        "ingredients": ["Shatavari Caps (60)", "Chandraprabha Vati (60)", "Saffron Milk Mix (50 g)"],
        "doshaTags": ["Vata-Pitta imbalance"],
        "howToUse": ["Shatavari 1 cap 2× daily;", "Chandraprabha 1 tab after dinner;", "Milk Mix ½ tsp in warm milk at night."],
        "routine": ["Eat warm cooked meals.", "Abhyanga 2×/week.", "Restorative yoga."],
        "cautions": ["Use only with practitioner guidance during pregnancy."],
        "imageUrl": "https://picsum.photos/400/400"
      },
      {
        "id": "mens-vitality-kit", "title": "Men’s Vitality Kit", "priceINR": 1399,
        "shortBenefit": "For stamina, reproductive strength.",
        "ingredients": ["Ashwagandha Caps (60)", "Safed Musli Powder (50 g)", "Gokshura Tabs (60)"],
        "doshaTags": ["Vata↑", "All"],
        "howToUse": ["Ashwagandha 1 cap bedtime;", "Musli ½ tsp with milk AM;", "Gokshura 1 tab after lunch."],
        "routine": ["Strength yoga 20 min.", "Sleep early.", "Avoid alcohol/smoking."],
        "cautions": ["Consult with BP meds;", "Avoid with active kidney disease without advice."],
        "imageUrl": "https://picsum.photos/400/400"
      }
  ],
  'immunity-energy': [
      {
        "id": "daily-immunity-kit", "title": "Daily Immunity Kit", "priceINR": 799,
        "shortBenefit": "For everyday resistance & energy.",
        "ingredients": ["Giloy Caps (60)", "Amla Juice (500 ml)", "Tulsi Drops (30 ml)"],
        "doshaTags": ["All", "esp. Kapha-Pitta"],
        "howToUse": ["Giloy 1 cap AM;", "Amla Juice 20 ml + water AM;", "Tulsi 3–5 drops PM."],
        "routine": ["Eat regular meals.", "7–8 h sleep.", "10-min sunlight exposure."],
        "cautions": ["Consult before Giloy with autoimmune conditions."],
        "imageUrl": "https://picsum.photos/400/400"
      },
      {
        "id": "rasayana-energy-kit", "title": "Rasayana Energy Kit", "priceINR": 1499,
        "shortBenefit": "For rejuvenation, convalescence.",
        "ingredients": ["Chyawanprash (500 g)", "Brahma Rasayana (100 g)", "Guduchi Tabs (60)"],
        "doshaTags": ["Vata↑", "All"],
        "howToUse": ["Chyawanprash 1 tsp AM;", "Brahma Rasayana 1 tsp at 4 pm;", "Guduchi 1 tab after dinner."],
        "routine": ["Gentle walks.", "Screen-time breaks.", "Evening meditation."],
        "cautions": ["Diabetic patients—monitor sugars (sweet rasayanas)."],
        "imageUrl": "https://picsum.photos/400/400"
      }
  ],
  'detox-purification': [
       {
        "id": "liver-detox-kit", "title": "Liver Detox Kit", "priceINR": 999,
        "shortBenefit": "For fatty liver, sluggish digestion, skin dullness.",
        "ingredients": ["Kutki Churna (50 g)", "Triphala Caps (60)", "Manjistha Powder (50 g)"],
        "doshaTags": ["Pitta-Kapha"],
        "howToUse": ["Triphala 1 cap at night;", "Kutki ¼ tsp after lunch 5 days/week;", "Manjistha ½ tsp PM."],
        "routine": ["Eat light khichdi dinner.", "Drink warm water.", "No late nights."],
        "cautions": ["Use Kutki sparingly if very underweight;", "Avoid during pregnancy."],
        "imageUrl": "https://picsum.photos/400/400"
      },
      {
        "id": "panchakarma-support-kit", "title": "Panchakarma Support Kit", "priceINR": 1799,
        "shortBenefit": "For seasonal cleanse, sinus/lax Vata support.",
        "ingredients": ["Triphala Churna (100 g)", "Dashamoola Tabs (60)", "Anu Taila (15 ml)"],
        "doshaTags": ["Vata↑", "Kapha↑"],
        "howToUse": ["Triphala ½ tsp at night;", "Dashamoola 1 tab 2× daily;", "Anu Taila Nasya 2–3 drops/nostril AM (trained guidance preferred)."],
        "routine": ["Gentle yoga twists.", "Early dinners.", "Digital detox evenings."],
        "cautions": ["Avoid Nasya during active cold/fever;", "Not for pregnancy."],
        "imageUrl": "https://picsum.photos/400/400"
      }
  ]
};
    
