import type { Pooja, Festival, Mantra, Temple, Category, SubCategory, SubSubCategory } from './types';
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
    imageUrl: 'https://placehold.co/600x400',
  },
  {
    id: 'temple-2',
    name: 'Vaishno Devi Temple, Katra',
    location: 'Katra, Jammu and Kashmir',
    description: 'A holy pilgrimage destination nestled in the Trikuta Mountains, dedicated to the Goddess Vaishno Devi.',
    imageUrl: 'https://placehold.co/600x400',
  },
  {
    id: 'temple-3',
    name: 'Tirupati Balaji Temple, Tirumala',
    location: 'Tirumala, Andhra Pradesh',
    description: 'A landmark Vaishnavite temple dedicated to Venkateswara, a form of Vishnu, who is believed to have appeared here to save mankind.',
    imageUrl: 'https://placehold.co/600x400',
  },
];


export const CATEGORIES: Category[] = [
  { id: 'rituals', title: 'Pooja & Rituals', icon: Sparkles },
  { id: 'samagri', title: 'Samagri & Kits', icon: ShoppingBasket },
  { id: 'priests', title: 'Priests & Experts', icon: BookUser },
  { id: 'donations', title: 'Donations & Temple Services', icon: HeartHandshake },
  { id: 'learning', title: 'Learning & Content', icon: BookOpen },
  { id: 'festivals', title: 'Festivals & Calendar', icon: CalendarDays },
  { id: 'community', title: 'Community & Social', icon: Users },
  { id: 'ecommerce', title: 'E-commerce Add-ons', icon: ShoppingBag },
  { id: 'premium', title: 'Premium Features', icon: Gem },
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
    { id: 'gau-seva', title: 'Gau Seva', icon: MessageSquare },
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
};

export const SUB_SUB_CATEGORIES: Record<string, Record<string, SubSubCategory[]>> = {
  rituals: {
    daily: [
      { id: 'morning-aarti', title: 'Morning Aarti', icon: Sunrise },
      { id: 'evening-aarti', title: 'Evening Aarti', icon: Sunset },
      { id: 'hanuman-chalisa', title: 'Hanuman Chalisa', icon: Shield },
      { id: 'shiv-abhishek', title: 'Shiv Abhishek', icon: Flame },
      { id: 'vishnu-sahasranama', title: 'Vishnu Sahasranama', icon: BookOpen },
    ],
    festival: [
      { id: 'diwali-laxmi', title: 'Diwali Laxmi Pooja', icon: HandCoins },
      { id: 'navratri-durga', title: 'Navratri Durga Pooja', icon: Crown },
      { id: 'ganesh-chaturthi', title: 'Ganesh Chaturthi Pooja', icon: Smile },
      { id: 'janmashtami', title: 'Janmashtami Pooja', icon: Gift },
      { id: 'holi', title: 'Holi Pooja', icon: PartyPopper },
    ],
    special: [
      { id: 'grih-pravesh', title: 'Grih Pravesh', icon: Home },
      { id: 'marriage', title: 'Marriage Rituals', icon: Heart },
      { id: 'navagraha-shanti', title: 'Navagraha Shanti', icon: Star },
      { id: 'rudrabhishek', title: 'Rudrabhishek', icon: Zap },
      { id: 'vastu-shanti', title: 'Vastu Shanti', icon: Building2 },
    ],
    personal: [
      { id: 'birthday', title: 'Birthday Pooja', icon: Gift },
      { id: 'career', title: 'Career Success Pooja', icon: Briefcase },
      { id: 'health', title: 'Health & Healing Pooja', icon: Heart },
      { id: 'education', title: 'Education Pooja', icon: GraduationCap },
      { id: 'business', title: 'Business Prosperity Pooja', icon: Building2 },
    ],
  },
};
