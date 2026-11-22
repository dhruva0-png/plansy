import pickleballImg from '../assets/images/pickleball_social_1795348085792.jpg';
import tacoCrawlImg from '../assets/images/taco_crawl_1795348084472.jpg';
import sunriseKayakImg from '../assets/images/sunrise_kayak_1795348084922.jpg';
import parkRunImg from '../assets/images/park_run_club_1795348085289.jpg';
import parkPicnicImg from '../assets/images/park_picnic_sketch_1795348084432.jpg';
import type { Activity, MoodCategory, NotificationItem, UserProfile } from '../types/plansy';

export const COVER_PRESETS: Record<MoodCategory, { label: string; image: string }[]> = {
  Sports: [
    { label: 'Court Rally', image: pickleballImg },
    { label: 'Park Run', image: parkRunImg },
  ],
  Food: [
    { label: 'Street Taco Patio', image: tacoCrawlImg },
    { label: 'Lawn Picnic & Matcha', image: parkPicnicImg },
  ],
  Outdoors: [
    { label: 'Sunrise Lake Dock', image: sunriseKayakImg },
    { label: 'Sunny Park Blanket', image: parkPicnicImg },
  ],
};

export const INITIAL_ACTIVITIES: Activity[] = [
  {
    id: 'plan-pickleball',
    title: 'Golden Hour Pickleball & Cold Brew',
    mood: 'Sports',
    image: pickleballImg,
    date: 'Today, Nov 22',
    time: '4:30 PM',
    location: 'Riverside Courts, Court 4',
    neighborhood: 'Eastside',
    distanceMiles: 0.6,
    vibeTags: ['golden-hour', 'beginner-friendly', 'casual-rally'],
    spotsTotal: 8,
    spotsTaken: 5,
    hostName: 'Maya Lin',
    hostInitials: 'ML',
    hostColor: '#FF4F87',
    description:
      'Friendly doubles rotation with zero pressure and good tunes from a portable speaker. Extra paddles available if you are trying pickleball for the first time.',
    whatToBring: 'Sneakers, water bottle, and sunglasses',
  },
  {
    id: 'plan-tacos',
    title: 'Mission Alley Street Taco Crawl',
    mood: 'Food',
    image: tacoCrawlImg,
    date: 'Tonight, Nov 22',
    time: '7:15 PM',
    location: 'La Palma Patio & 22nd St',
    neighborhood: 'Mission District',
    distanceMiles: 1.2,
    vibeTags: ['street-eats', 'spicy-salsa', 'patio-lights'],
    spotsTotal: 10,
    spotsTaken: 7,
    hostName: 'Diego Vega',
    hostInitials: 'DV',
    hostColor: '#FFB52E',
    description:
      'Three neighborhood taco stops in 90 minutes, finishing with warm churros and horchata under the string lights. Veggie and vegan stops included.',
    whatToBring: 'Appetite and small cash or tap-to-pay',
  },
  {
    id: 'plan-kayak',
    title: 'Sunrise Kayak & Matcha by the Dock',
    mood: 'Outdoors',
    image: sunriseKayakImg,
    date: 'Sun, Nov 23',
    time: '7:00 AM',
    location: 'Emerald Cove Boathouse',
    neighborhood: 'Lakeshore',
    distanceMiles: 2.4,
    vibeTags: ['early-bird', 'glassy-water', 'matcha-stop'],
    spotsTotal: 6,
    spotsTaken: 4,
    hostName: 'Sora Takahashi',
    hostInitials: 'ST',
    hostColor: '#4CC9B0',
    description:
      'Catch the morning mist drifting off the lake on an easy 45-minute paddle loop, followed by iced oat matcha and pastries on the wooden pier.',
    whatToBring: 'Warm windbreaker and dry socks',
  },
  {
    id: 'plan-runclub',
    title: 'Sunday 5K Social Jog & Bagels',
    mood: 'Sports',
    image: parkRunImg,
    date: 'Sun, Nov 23',
    time: '9:30 AM',
    location: 'Cedar Park Fountain',
    neighborhood: 'North Loop',
    distanceMiles: 0.9,
    vibeTags: ['conversational-pace', 'no-drop', 'carbs-after'],
    spotsTotal: 16,
    spotsTaken: 11,
    hostName: 'Julian Brooks',
    hostInitials: 'JB',
    hostColor: '#FF4F87',
    description:
      'An easy, chatty 5K loop through the shaded park trail where nobody gets left behind. We wrap up with sesame bagels and iced coffee around 10:15.',
    whatToBring: 'Running shoes and good morning energy',
  },
  {
    id: 'plan-picnic',
    title: 'Sketchbook Picnic & Berry Tart Hang',
    mood: 'Outdoors',
    image: parkPicnicImg,
    date: 'Sun, Nov 23',
    time: '2:00 PM',
    location: 'Meadow Lawn, Big Oak Tree',
    neighborhood: 'Botanic Park',
    distanceMiles: 1.5,
    vibeTags: ['slow-sunday', 'sketch-and-chat', 'iced-matcha'],
    spotsTotal: 12,
    spotsTaken: 8,
    hostName: 'Cleo Bennett',
    hostInitials: 'CB',
    hostColor: '#4CC9B0',
    description:
      'Bring a notebook, markers, or just yourself. We will spread out big checkered blankets under the oak tree, share croissants and berries, and doodle together.',
    whatToBring: 'A sketchbook or favorite snack to share',
  },
  {
    id: 'plan-dumplings',
    title: 'Late Afternoon Dumpling & Chai Walk',
    mood: 'Food',
    image: tacoCrawlImg,
    date: 'Mon, Nov 24',
    time: '5:45 PM',
    location: 'Lantern Lane Market Gate',
    neighborhood: 'Old Town',
    distanceMiles: 1.8,
    vibeTags: ['comfort-food', 'small-group', 'chai-finish'],
    spotsTotal: 8,
    spotsTaken: 6,
    hostName: 'Aarav Patel',
    hostInitials: 'AP',
    hostColor: '#FFB52E',
    description:
      'A relaxed twilight walk sampling crispy pan-fried dumplings, sesame noodles, and spiced cardamom chai from three family-run neighborhood spots.',
    whatToBring: 'Comfy walking shoes',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Spot confirmed for Sunday 5K',
    message: 'Julian Brooks pinned the meetup point at Cedar Park Fountain.',
    timeAgo: '12m ago',
    unread: true,
    activityId: 'plan-runclub',
    accent: 'pink',
  },
  {
    id: 'notif-2',
    title: '3 spots left for Taco Crawl',
    message: 'Mission Alley Street Taco Crawl is filling up for tonight at 7:15 PM.',
    timeAgo: '1h ago',
    unread: true,
    activityId: 'plan-tacos',
    accent: 'marigold',
  },
  {
    id: 'notif-3',
    title: 'Weather looks clear for Sunrise Kayak',
    message: 'Calm winds and 62°F forecast at Emerald Cove Boathouse tomorrow.',
    timeAgo: '4h ago',
    unread: false,
    activityId: 'plan-kayak',
    accent: 'mint',
  },
];

export const INITIAL_PROFILE: UserProfile = {
  name: 'Dhruva S.',
  handle: '@dhruva.plans',
  neighborhood: 'Eastside',
  bio: 'Always down for golden hour pickleball, street tacos, and slow Sunday park hangs.',
  favoriteMoods: ['Sports', 'Food', 'Outdoors'],
};
