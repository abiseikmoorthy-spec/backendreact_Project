import tnHeroImg from '../assets/tn-hero.jpg';
import ootyImg from '../assets/ooty.jpg';
import kodaikanalImg from '../assets/kodaikanal.jpg';
import chennaiImg from '../assets/chennai.jpg';
import maduraiImg from '../assets/madurai.jpg';
import rameswaramImg from '../assets/rameswaram.jpg';
import kanyakumariImg from '../assets/kanyakumari.jpg';
import yercaudImg from '../assets/yercaud.jpg';
import thanjavurImg from '../assets/thanjavur.jpg';

export const heroData = {
  image: tnHeroImg,
  alt: 'Ancient Dravidian temple architecture overlooking serene palm-lined Tamil Nadu coast and misty hills at sunset',
  heading: 'Discover Tamil Nadu With SKP Travels',
  subtitle:
    'Comfortable journeys, unforgettable destinations and amazing travel experiences.',
};

export const pickupCities = [
  'Chennai',
  'Coimbatore',
  'Madurai',
  'Tiruchirappalli (Trichy)',
  'Salem',
  'Bengaluru',
];

export const destinationsData = [
  {
    id: 'ooty',
    name: 'Ooty',
    subtitle: 'Queen of Hill Stations',
    region: 'Nilgiris District',
    category: 'Hill Stations',
    bestTime: 'Oct – Jun',
    startingPrice: '₹12,500',
    image: ootyImg,
    highlights: ['Nilgiri Mountain Railway', 'Doddabetta Peak', 'Tea Estates'],
    description:
      'Misty emerald tea gardens, colonial bungalows, and scenic hairpin climbs across the Blue Mountains.',
  },
  {
    id: 'kodaikanal',
    name: 'Kodaikanal',
    subtitle: 'Princess of Hill Stations',
    region: 'Palani Hills',
    category: 'Hill Stations',
    bestTime: 'Sep – May',
    startingPrice: '₹13,900',
    image: kodaikanalImg,
    highlights: ['Kodai Lake', 'Coaker’s Walk', 'Pine Forest'],
    description:
      'Star-shaped misty lake waters, shola pine forests, and serene valley viewpoints high in the Western Ghats.',
  },
  {
    id: 'chennai',
    name: 'Chennai',
    subtitle: 'Coastal Heritage Capital',
    region: 'Coromandel Coast',
    category: 'Coastal & Sea',
    bestTime: 'Nov – Mar',
    startingPrice: '₹8,500',
    image: chennaiImg,
    highlights: ['Marina Beach Sunrise', 'Mylapore Heritage', 'Mahabalipuram'],
    description:
      'Golden Bay of Bengal sunrises, classical Carnatic culture, Indo-Saracenic landmarks, and coastal cuisine.',
  },
  {
    id: 'madurai',
    name: 'Madurai',
    subtitle: 'The Athens of the East',
    region: 'Vaigai River Basin',
    category: 'Temple & Heritage',
    bestTime: 'Oct – Mar',
    startingPrice: '₹11,200',
    image: maduraiImg,
    highlights: [
      'Meenakshi Amman Temple',
      'Thirumalai Nayakkar Palace',
      'Jigarthanda Trail',
    ],
    description:
      '2,500-year-old living heritage city crowned by towering polychrome temple gopurams and vibrant night bazaars.',
  },
  {
    id: 'rameswaram',
    name: 'Rameswaram',
    subtitle: 'Sacred Pamban Island',
    region: 'Gulf of Mannar',
    category: 'Temple & Heritage',
    bestTime: 'Oct – Apr',
    startingPrice: '₹11,800',
    image: rameswaramImg,
    highlights: [
      'Pamban Sea Bridge',
      'Ramanathaswamy Temple',
      'Dhanushkodi',
    ],
    description:
      'Cross the iconic Pamban sea viaduct to sacred pillared corridors and the tranquil ghost-town sands of Dhanushkodi.',
  },
  {
    id: 'kanyakumari',
    name: 'Kanyakumari',
    subtitle: 'Where Three Seas Meet',
    region: 'Southernmost India',
    category: 'Coastal & Sea',
    bestTime: 'Oct – Mar',
    startingPrice: '₹12,900',
    image: kanyakumariImg,
    highlights: [
      'Vivekananda Rock Memorial',
      'Thiruvalluvar Statue',
      'Triveni Sunrise',
    ],
    description:
      'Witness both sunrise and moonrise over the confluence of the Arabian Sea, Indian Ocean, and Bay of Bengal.',
  },
  {
    id: 'yercaud',
    name: 'Yercaud',
    subtitle: 'Jewel of the Shevaroys',
    region: 'Salem District',
    category: 'Hill Stations',
    bestTime: 'All Year',
    startingPrice: '₹9,800',
    image: yercaudImg,
    highlights: ['Emerald Lake', 'Coffee Plantations', 'Pagoda Point'],
    description:
      'A peaceful, crowd-free Eastern Ghats sanctuary filled with spice groves, silver oaks, and cool misty mornings.',
  },
  {
    id: 'thanjavur',
    name: 'Thanjavur',
    subtitle: 'Imperial Chola Capital',
    region: 'Cauvery Delta',
    category: 'Temple & Heritage',
    bestTime: 'Nov – Mar',
    startingPrice: '₹10,500',
    image: thanjavurImg,
    highlights: [
      'Brihadeeswarar Temple',
      'Maratha Royal Palace',
      'Saraswathi Mahal',
    ],
    description:
      'UNESCO World Heritage Chola granite marvels, bronze artistry, classical Bharatanatyam, and fertile delta charm.',
  },
];

export const servicesData = [
  {
    id: 'car-rental',
    title: 'Car Rental',
    badge: 'Chauffeur-Driven Fleet',
    rate: 'From ₹18 / km',
    summary:
      'Immaculately maintained Toyota Innova Crysta, Hycross, luxury sedans, and Force Urbania vans with uniformed, route-certified Tamil Nadu chauffeurs.',
    features: [
      'Airport & Railway Station Tarmac Pickup',
      'Flexible Hourly, Daily & Outstation Tariffs',
      'GPS-Tracked Vehicles & 24×7 Backup Fleet',
    ],
    ctaLabel: 'Book Car Rental',
    to: '/car-booking',
  },
  {
    id: 'tourist-bus',
    title: 'Tourist Bus',
    badge: 'Group & Coach Charters',
    rate: 'From ₹34 / km',
    summary:
      'Spacious 18-seater Mini Buses, 25/35/45 seater coaches, Volvo Luxury AC Coaches, and AC Sleeper Buses built for weddings, yatras, and corporate offsites.',
    features: [
      'Reclining Pushback Seats & Onboard Entertainment',
      'Dual-Driver Highway Safety Protocol',
      'Dedicated Luggage Bays & First-Aid Kits',
    ],
    ctaLabel: 'Book Tourist Bus',
    to: '/bus-booking',
  },
  {
    id: 'tour-packages',
    title: 'Tour Packages',
    badge: 'All-Inclusive Curation',
    rate: 'From ₹11,800 / guest',
    summary:
      'End-to-end Tamil Nadu and South India itineraries combining handpicked boutique hotels, temple darshan coordination, and private sightseeing.',
    features: [
      'Custom Family, Honeymoon & Senior-Friendly Pacing',
      'Verified Heritage Resorts & Hill-View Stays',
      'Transparent INR Proposals with GST Billing',
    ],
    ctaLabel: 'Browse Tour Packages',
    to: '/packages',
  },
];

export const featuredPackagesData = [
  {
    id: 'nilgiri-mist',
    title: 'Ooty & Kodaikanal Misty Hills',
    location: 'Ooty • Coonoor • Kodaikanal',
    destinationKey: 'Ooty',
    category: 'Hill Stations',
    duration: '5 Nights / 6 Days',
    price: '₹28,500',
    rating: '4.9',
    tag: 'Bestseller',
    image: ootyImg,
    description:
      'Toy train ride in the Nilgiris, private tea estate tasting, and lakeside luxury stays in Ooty & Kodaikanal.',
    to: '/packages',
  },
  {
    id: 'sacred-triveni',
    title: 'Madurai, Rameswaram & Kanyakumari',
    location: 'Madurai • Rameswaram • Kanyakumari',
    destinationKey: 'Madurai',
    category: 'Temple & Heritage',
    duration: '4 Nights / 5 Days',
    price: '₹24,900',
    rating: '5.0',
    tag: 'Temple Trail',
    image: maduraiImg,
    description:
      'Priority temple darshan guidance, Pamban Bridge coastal drive, Dhanushkodi excursion, and Triveni sunset.',
    to: '/packages',
  },
  {
    id: 'chola-heritage',
    title: 'Chennai, Mahabalipuram & Thanjavur',
    location: 'Chennai • Pondicherry • Thanjavur',
    destinationKey: 'Thanjavur',
    category: 'Temple & Heritage',
    duration: '4 Nights / 5 Days',
    price: '₹23,400',
    rating: '4.9',
    tag: 'UNESCO Heritage',
    image: thanjavurImg,
    description:
      'Explore Pallava shore temples, French Quarter boulevards, and the monumental Chola Brihadeeswarar Temple.',
    to: '/packages',
  },
  {
    id: 'kodai-yercaud-escape',
    title: 'Yercaud & Kodaikanal Pine Retreat',
    location: 'Yercaud • Kodaikanal',
    destinationKey: 'Yercaud',
    category: 'Hill Stations',
    duration: '4 Nights / 5 Days',
    price: '₹21,800',
    rating: '4.8',
    tag: 'Weekend Luxury',
    image: yercaudImg,
    description:
      'Shade-grown coffee estate walks in Yercaud paired with mist-kissed pine trails and boating in Kodaikanal.',
    to: '/packages',
  },
  {
    id: 'coastal-odyssey',
    title: 'Rameswaram & Kanyakumari Sea Odyssey',
    location: 'Rameswaram • Kanyakumari',
    destinationKey: 'Rameswaram',
    category: 'Coastal & Sea',
    duration: '3 Nights / 4 Days',
    price: '₹19,500',
    rating: '4.9',
    tag: 'Coastal Escape',
    image: rameswaramImg,
    description:
      'Turquoise Gulf of Mannar vistas, Pamban sea bridge sunrise, and Vivekananda Rock ferry tour.',
    to: '/packages',
  },
  {
    id: 'grand-tamil-nadu',
    title: 'Grand Tamil Nadu Heritage Circuit',
    location: 'Chennai • Madurai • Ooty • Kanyakumari',
    destinationKey: 'Chennai',
    category: 'Coastal & Sea',
    duration: '8 Nights / 9 Days',
    price: '₹46,900',
    rating: '5.0',
    tag: 'Signature Circuit',
    image: kanyakumariImg,
    description:
      'Our flagship state-wide grand tour uniting Coromandel coasts, Chola temples, and Nilgiri mountain estates.',
    to: '/packages',
  },
];

export const specialOffersData = [
  {
    id: 'nilgiri-early',
    badge: 'Limited Season Deal',
    discount: '15% OFF',
    title: 'Nilgiris & Kodaikanal Summer Escape',
    description:
      'Book your Ooty, Coonoor, or Kodaikanal family retreat 21 days in advance and enjoy complimentary heritage toy-train tickets.',
    code: 'SKPHILLS15',
    validity: 'Valid for departures till June 2027',
  },
  {
    id: 'temple-circuit',
    badge: 'Senior & Family Special',
    discount: '₹4,000 OFF',
    title: 'Divya Desam & Temple Heritage Yatra',
    description:
      'Includes dedicated Innova Crysta chauffeur, ground-floor resort room preferences, and Madurai–Rameswaram–Thanjavur guide support.',
    code: 'YATRA4000',
    validity: 'Applicable on 4+ night family bookings',
  },
  {
    id: 'group-coach',
    badge: 'Corporate & Wedding Fleet',
    discount: '20% OFF',
    title: 'Luxury Tourist Bus & Caravan Charter',
    description:
      'Special slab tariffs for multi-day 20 to 45 seater Volvo and BharatBenz tourist bus rentals originating from Chennai or Coimbatore.',
    code: 'SKPCOACH20',
    validity: 'Zero hidden driver allowance charges',
  },
];

export const whyChooseUsData = [
  {
    number: '01',
    title: 'Born in Tamil Nadu, Trusted Pan-India',
    description:
      '18+ years of local mastery across Nilgiri ghat roads, Chola temple circuits, and coastal corridors with offices in Chennai, Madurai & Coimbatore.',
  },
  {
    number: '02',
    title: 'Sanitized, Late-Model AC Fleet',
    description:
      'Every Innova Crysta, Urbania, and Volvo coach undergoes a 28-point safety check before departure with verified multilingual chauffeurs.',
  },
  {
    number: '03',
    title: '24×7 Live Yatra Concierge',
    description:
      'Never talk to a bot mid-journey. A dedicated Tamil Nadu travel coordinator tracks your route and assists with darshan or hotel check-ins anytime.',
  },
  {
    number: '04',
    title: 'Transparent All-Inclusive INR Billing',
    description:
      'No last-minute toll surprises or hidden state-permit fees. Receive itemized quotes with GST-compliant invoices from day one.',
  },
];

export const testimonialsData = [
  {
    id: 'rev-1',
    name: 'Karthik & Priya Subramanian',
    city: 'Chennai',
    trip: 'Grand Tamil Nadu Heritage Circuit (9 Days)',
    rating: 5,
    quote:
      'SKP Travels handled our parents’ golden anniversary tour across Madurai, Rameswaram, and Kanyakumari effortlessly. Our driver Ramesh knew every temple timing and local breakfast spot.',
  },
  {
    id: 'rev-2',
    name: 'Ananya Deshmukh',
    city: 'Pune',
    trip: 'Ooty & Kodaikanal Misty Hills (6 Days)',
    rating: 5,
    quote:
      'From Coimbatore airport pickup in a spotless Innova Crysta to heritage tea bungalow check-ins in Ooty, everything felt curated and unhurried. Truly lives up to their tagline.',
  },
  {
    id: 'rev-3',
    name: 'Senthil Nathan R.',
    city: 'Coimbatore',
    trip: 'Corporate Tourist Bus Charter — Yercaud',
    rating: 5,
    quote:
      'We chartered two 35-seater luxury coaches for our company offsite in Yercaud. Punctual arrival, courteous drivers, and crystal-clear GST invoicing without a single follow-up.',
  },
];

export const officesData = [
  {
    city: 'Chennai (Headquarters)',
    address: 'SKP House, 42 Anna Salai, Nungambakkam, Chennai — 600006',
    phone: '+91 44 2829 7570',
  },
  {
    city: 'Madurai Heritage Desk',
    address: '18 West Masi Street, Near Meenakshi South Tower, Madurai — 625001',
    phone: '+91 452 234 7570',
  },
  {
    city: 'Coimbatore Nilgiris Hub',
    address: '96 Race Course Road, Gopalapuram, Coimbatore — 641018',
    phone: '+91 422 222 7570',
  },
];
