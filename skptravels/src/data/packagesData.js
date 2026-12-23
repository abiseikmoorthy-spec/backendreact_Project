import ootyImg from '../assets/ooty.jpg';
import kodaikanalImg from '../assets/kodaikanal.jpg';
import rameswaramImg from '../assets/rameswaram.jpg';
import maduraiImg from '../assets/madurai.jpg';
import kanyakumariImg from '../assets/kanyakumari.jpg';
import yercaudImg from '../assets/yercaud.jpg';
import thanjavurImg from '../assets/thanjavur.jpg';
import tnHeroImg from '../assets/tn-hero.jpg';

export const packageCategories = [
  'All',
  'Hill Stations',
  'Temple & Heritage',
  'Coastal & Sea',
  'Grand Circuit',
];

export const tourPackagesData = [
  {
    id: 'pkg-ooty',
    title: 'Ooty — Queen of Hill Stations',
    shortName: 'Ooty',
    category: 'Hill Stations',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    price: 14900,
    badge: 'Nilgiri Escape',
    image: ootyImg,
    transport: 'AC Toyota Innova Crysta / Sedan (Coimbatore Pickup & Drop)',
    hotel: '4-Star Heritage Tea Estate Resort (Mountain-View Deluxe Room)',
    food: 'Daily Buffet Breakfast & 2 Traditional Nilgiri / South Indian Dinners',
    sightseeing: [
      'Nilgiri Mountain Toy Train',
      'Botanical Gardens & Rose Garden',
      'Doddabetta Peak',
      'Ooty Lake & Boat House',
      'Pykara Falls & Coonoor Tea Factory',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Coimbatore & Ascent to Ooty',
        details:
          'Warm welcome at Coimbatore Airport/Junction. Scenic ghat drive via Mettupalayam and Coonoor to Ooty. Check into your heritage tea-estate resort, followed by an evening boat ride on Ooty Lake and Charring Cross stroll.',
      },
      {
        day: 'Day 2',
        title: 'Coonoor Toy Train, Doddabetta & Tea Estates',
        details:
          'Morning visit to Doddabetta Peak—the highest point in the Nilgiris—and Government Botanical Gardens. Afternoon heritage Nilgiri Mountain Railway ride toward Coonoor, Sim’s Park, and private tea-tasting session.',
      },
      {
        day: 'Day 3',
        title: 'Pykara Waterfalls & Departure',
        details:
          'After breakfast, drive past Wenlock Downs shooting meadows to Pykara Lake and Waterfalls. Proceed down the Nilgiri foothills to Coimbatore for your onward flight or train.',
      },
    ],
  },
  {
    id: 'pkg-kodaikanal',
    title: 'Kodaikanal — Misty Pine & Lake Retreat',
    shortName: 'Kodaikanal',
    category: 'Hill Stations',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    price: 15600,
    badge: 'Couples & Family Favorite',
    image: kodaikanalImg,
    transport: 'Private AC Innova Crysta / Dzire (Madurai or Kodai Road Transfer)',
    hotel: '4-Star Lakefront Boutique Resort with Fireplace Lounge',
    food: 'Daily Hot Breakfast, Evening Filter Coffee & 2 Campfire Dinners',
    sightseeing: [
      'Kodaikanal Star Lake',
      'Coaker’s Walk & Bryant Park',
      'Pillar Rocks & Guna Caves',
      'Pine Forest & Moir Point',
      'Silver Cascade Falls',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Madurai Pickup & Scenic Ghat Climb to Kodaikanal',
        details:
          'Meet our chauffeur in Madurai and ascend the Palani Hills with a photo stop at Silver Cascade Falls. Check into your lakeside resort and enjoy an unhurried evening walk along Coaker’s Walk.',
      },
      {
        day: 'Day 2',
        title: 'Pine Forests, Pillar Rocks & Lakeside Boating',
        details:
          'Full-day sightseeing covering Upper Lake View, Moir Point, towering Pine Forest trails, Guna Caves, and Pillar Rocks. Afternoon pedal-boating or cycling around Kodaikanal Lake and Bryant Park.',
      },
      {
        day: 'Day 3',
        title: 'Kurinji Andavar Temple & Return Transfer',
        details:
          'Morning visit to Kurinji Andavar Temple and homemade chocolate markets before returning to Madurai or Kodai Road Railway Station.',
      },
    ],
  },
  {
    id: 'pkg-rameswaram',
    title: 'Rameswaram — Sacred Island & Pamban Sea',
    shortName: 'Rameswaram',
    category: 'Temple & Heritage',
    duration: '2 Days / 1 Night',
    days: 2,
    nights: 1,
    price: 9800,
    badge: 'Sacred Island',
    image: rameswaramImg,
    transport: 'Private AC Sedan / SUV (Madurai–Rameswaram Round Transfer)',
    hotel: 'Premium 3-Star Coastal Hotel near Ramanathaswamy East Gopuram',
    food: 'Pure Vegetarian South Indian Breakfast & Traditional Temple-Town Dinner',
    sightseeing: [
      'Pamban Sea Bridge',
      'Sri Ramanathaswamy Temple (22 Theerthams)',
      'Dhanushkodi & Arichal Munai',
      'Dr. A.P.J. Abdul Kalam Memorial',
      'Agni Theertham Beach',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Pamban Bridge Crossing & Ramanathaswamy Darshan',
        details:
          'Drive from Madurai across the iconic Pamban Bridge over the turquoise Gulf of Mannar. Visit Dr. A.P.J. Abdul Kalam Memorial and proceed for evening darshan at Sri Ramanathaswamy Temple’s famed 1,212-pillar corridor.',
      },
      {
        day: 'Day 2',
        title: 'Agni Theertham Sunrise & Dhanushkodi Excursion',
        details:
          'Early morning holy dip at Agni Theertham and 22 sacred wells inside the temple. Post breakfast, explore Dhanushkodi Ghost Town and Arichal Munai where the Bay of Bengal meets the Indian Ocean before returning.',
      },
    ],
  },
  {
    id: 'pkg-madurai',
    title: 'Madurai — The Living Temple City',
    shortName: 'Madurai',
    category: 'Temple & Heritage',
    duration: '2 Days / 1 Night',
    days: 2,
    nights: 1,
    price: 8900,
    badge: 'Cultural Heritage',
    image: maduraiImg,
    transport: 'AC Sedan / SUV for Full-Day City Sightseeing & Airport Transfers',
    hotel: '4-Star Heritage Courtyard Hotel in Madurai',
    food: 'Daily Breakfast + Curated Madurai Culinary Trail Dinner (Jigarthanda & Chettinad)',
    sightseeing: [
      'Meenakshi Amman Temple',
      'Thirumalai Nayakkar Palace',
      'Gandhi Memorial Museum',
      'Alagar Kovil & Pazhamudircholai',
      'Puthu Mandapam Handicrafts',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Meenakshi Amman Temple & Evening Aarti',
        details:
          'Arrival in Madurai and check-in. Afternoon guided tour of the 17th-century Thirumalai Nayakkar Palace and Gandhi Memorial Museum. Evening guided darshan at Meenakshi Amman Temple culminating in the Palliarai ceremony.',
      },
      {
        day: 'Day 2',
        title: 'Alagar Kovil Hills & Local Bazaar Walk',
        details:
          'Morning drive to scenic Alagar Kovil and Pazhamudircholai Murugan Temple. Return via Puthu Mandapam textile galleries and savour authentic Madurai Jigarthanda before drop-off.',
      },
    ],
  },
  {
    id: 'pkg-kanyakumari',
    title: 'Kanyakumari — Triveni Sangam & Coastal Charm',
    shortName: 'Kanyakumari',
    category: 'Coastal & Sea',
    duration: '3 Days / 2 Nights',
    days: 3,
    nights: 2,
    price: 13800,
    badge: 'Sunrise & Sunset',
    image: kanyakumariImg,
    transport: 'AC Innova / Sedan (Trivandrum or Madurai–Kanyakumari–Suchindram)',
    hotel: '4-Star Sea-Facing Oceanfront Resort',
    food: 'Daily Breakfast & 2 Coastal South Indian Dinners',
    sightseeing: [
      'Vivekananda Rock Memorial',
      'Thiruvalluvar Statue Ferry',
      'Triveni Sangam Sunrise & Sunset',
      'Padmanabhapuram Wooden Palace',
      'Suchindram Thanumalayan Temple',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival & Triveni Sangam Sunset',
        details:
          'Pick-up and transfer to your sea-facing hotel in Kanyakumari. Evening visit to Bhagavathi Amman Temple and sunset viewpoint overlooking the convergence of three great oceans.',
      },
      {
        day: 'Day 2',
        title: 'Vivekananda Rock Ferry & Padmanabhapuram Palace',
        details:
          'Witness sunrise over the Bay of Bengal, followed by a ferry ride to Vivekananda Rock Memorial and Thiruvalluvar Statue. Afternoon excursion to the exquisite Padmanabhapuram Wooden Palace and Suchindram Temple.',
      },
      {
        day: 'Day 3',
        title: 'Vattakottai Fort & Departure',
        details:
          'Morning visit to granite coastal Vattakottai Fort for panoramic ocean views before comfortable drop-off at airport or railway station.',
      },
    ],
  },
  {
    id: 'pkg-yercaud',
    title: 'Yercaud — Emerald Lake & Coffee Estates',
    shortName: 'Yercaud',
    category: 'Hill Stations',
    duration: '2 Days / 1 Night',
    days: 2,
    nights: 1,
    price: 7900,
    badge: 'Weekend Sanctuary',
    image: yercaudImg,
    transport: 'AC Sedan / SUV (Salem Junction / Bengaluru–Yercaud Transfer)',
    hotel: 'Boutique Coffee-Plantation Hill Resort',
    food: 'Daily Breakfast & Plantation-Style Candlelit Dinner',
    sightseeing: [
      'Yercaud Emerald Lake',
      'Pagoda Point & Lady’s Seat',
      'Botanical & Rose Garden',
      'Kiliyur Falls',
      'Shevaroy Hills Coffee Walk',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: '20 Hairpin Bends & Emerald Lake Boating',
        details:
          'Scenic ascent through 20 lush hairpin bends of the Shevaroy Hills. Check into your coffee-estate retreat, enjoy boating at Emerald Lake, and watch sunset from Lady’s Seat viewpoint.',
      },
      {
        day: 'Day 2',
        title: 'Pagoda Point, Coffee Walk & Departure',
        details:
          'Morning mist walk through spice and pepper-clad coffee plantations, followed by Pagoda Point, Kiliyur Falls, and smooth descent to Salem or Bengaluru.',
      },
    ],
  },
  {
    id: 'pkg-temple-tour',
    title: 'Tamil Nadu Temple Tour — Divine Chola & Pandya Trail',
    shortName: 'Temple Tour',
    category: 'Temple & Heritage',
    duration: '5 Days / 4 Nights',
    days: 5,
    nights: 4,
    price: 26500,
    badge: 'Bestselling Yatra',
    image: thanjavurImg,
    transport: 'Private AC Toyota Innova Crysta for Entire 5-Day Circuit',
    hotel: '4-Star Heritage & Temple-Town Hotels (Trichy, Thanjavur, Madurai, Rameswaram)',
    food: 'Daily Pure-Veg Breakfast & 4 Traditional Regional Dinners',
    sightseeing: [
      'Srirangam Ranganathaswamy Temple',
      'Thanjavur Brihadeeswarar UNESCO Temple',
      'Madurai Meenakshi Amman Temple',
      'Rameswaram Ramanathaswamy Temple',
      'Pamban Bridge & Dhanushkodi',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Trichy Arrival — Srirangam & Rockfort',
        details:
          'Arrive in Tiruchirappalli. Afternoon visit to the grand Sri Ranganathaswamy Temple island complex and Rockfort Ucchi Pillayar Temple.',
      },
      {
        day: 'Day 2',
        title: 'Thanjavur Brihadeeswarar & Darasuram',
        details:
          'Drive to Thanjavur to marvel at the 1,000-year-old Chola UNESCO Brihadeeswarar Big Temple, Maratha Palace, and Airavatesvara Temple at Darasuram.',
      },
      {
        day: 'Day 3',
        title: 'Thanjavur to Madurai Meenakshi Amman',
        details:
          'Proceed to the ancient Pandya capital of Madurai. Afternoon visit to Thirumalai Nayakkar Palace and illuminated evening darshan at Meenakshi Amman Temple.',
      },
      {
        day: 'Day 4',
        title: 'Rameswaram Island & Pamban Sea Drive',
        details:
          'Morning drive across Pamban Bridge to Rameswaram. Visit Kalam Memorial, Agni Theertham, and complete the sacred 22-theertham darshan.',
      },
      {
        day: 'Day 5',
        title: 'Dhanushkodi Sunrise & Departure',
        details:
          'Optional dawn trip to Dhanushkodi tip before comfortable drop-off at Madurai Airport or Junction.',
      },
    ],
  },
  {
    id: 'pkg-complete-tn',
    title: 'Complete Tamil Nadu Tour — Coast, Temples & Hills',
    shortName: 'Complete Tamil Nadu',
    category: 'Grand Circuit',
    duration: '7 Days / 6 Nights',
    days: 7,
    nights: 6,
    price: 39800,
    badge: 'Signature Grand Tour',
    image: tnHeroImg,
    transport:
      'Private Chauffeur-Driven AC Innova Crysta / Luxury Coach (Chennai to Coimbatore)',
    hotel: 'Curated 4-Star Beachfront, Heritage & Hill-Station Resorts (6 Nights)',
    food: 'Daily Buffet Breakfast & 6 Curated Regional Dinners',
    sightseeing: [
      'Mahabalipuram Shore Temple & Pondicherry',
      'Thanjavur Big Temple',
      'Madurai Meenakshi Temple',
      'Rameswaram & Kanyakumari',
      'Kodaikanal & Ooty Nilgiris',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Chennai, Mahabalipuram & Pondicherry',
        details:
          'Begin from Chennai along the scenic East Coast Road. Explore UNESCO Shore Temple & Pancha Rathas in Mahabalipuram, then stroll Pondicherry’s French Quarter.',
      },
      {
        day: 'Day 2',
        title: 'Chidambaram & Thanjavur Chola Heritage',
        details:
          'Travel through the fertile Cauvery delta visiting Nataraja Temple in Chidambaram and the monumental Brihadeeswarar Temple in Thanjavur.',
      },
      {
        day: 'Day 3',
        title: 'Madurai Temples & Royal Palace',
        details:
          'Arrive in Madurai for Thirumalai Nayakkar Palace and evening temple rituals at Meenakshi Amman Temple.',
      },
      {
        day: 'Day 4',
        title: 'Rameswaram Sacred Island',
        details:
          'Cross Pamban Sea Bridge for Sri Ramanathaswamy darshan and Dhanushkodi coastal drive.',
      },
      {
        day: 'Day 5',
        title: 'Kanyakumari Triveni Sangam',
        details:
          'Head south to India’s tip for Vivekananda Rock Memorial ferry and dramatic three-ocean sunset.',
      },
      {
        day: 'Day 6',
        title: 'Ascend to Kodaikanal / Ooty Hills',
        details:
          'Journey from coastal plains into cool Western Ghats pine forests and tea plantations for a relaxing mountain evening.',
      },
      {
        day: 'Day 7',
        title: 'Nilgiri Highlights & Farewell Departure',
        details:
          'Morning botanical garden and tea-estate visit before smooth drop-off at Madurai or Coimbatore Airport.',
      },
    ],
  },
];

export const customDestinations = [
  { id: 'ooty', name: 'Ooty', suggestedDays: 2, baseSightseeingCost: 3400 },
  { id: 'kodaikanal', name: 'Kodaikanal', suggestedDays: 2, baseSightseeingCost: 3600 },
  { id: 'rameswaram', name: 'Rameswaram', suggestedDays: 1, baseSightseeingCost: 2600 },
  { id: 'madurai', name: 'Madurai', suggestedDays: 1, baseSightseeingCost: 2500 },
  { id: 'kanyakumari', name: 'Kanyakumari', suggestedDays: 2, baseSightseeingCost: 3200 },
  { id: 'yercaud', name: 'Yercaud', suggestedDays: 1, baseSightseeingCost: 2200 },
  { id: 'thanjavur', name: 'Thanjavur', suggestedDays: 1, baseSightseeingCost: 2400 },
  {
    id: 'chennai',
    name: 'Chennai & Mahabalipuram',
    suggestedDays: 1,
    baseSightseeingCost: 2600,
  },
];

export const hotelTiers = [
  {
    id: 'comfort-3star',
    name: '3-Star Comfort Boutique',
    description: 'Clean AC deluxe rooms in central locations',
    ratePerRoomPerNight: 3200,
  },
  {
    id: 'heritage-4star',
    name: '4-Star Heritage & Hill Resort',
    description: 'Scenic views, pool/courtyard, curated hospitality',
    ratePerRoomPerNight: 5800,
  },
  {
    id: 'luxury-5star',
    name: '5-Star Royal Palace & Spa',
    description: 'Signature suites, fine dining & concierge butler',
    ratePerRoomPerNight: 11500,
  },
];

export const vehicleOptions = [
  {
    id: 'sedan',
    name: 'AC Sedan (Dzire / Amaze)',
    capacity: 'Up to 4 Guests',
    ratePerDay: 3200,
  },
  {
    id: 'suv',
    name: 'AC SUV (Toyota Innova Crysta)',
    capacity: 'Up to 7 Guests',
    ratePerDay: 4800,
  },
  {
    id: 'luxury-car',
    name: 'Luxury Car (Mercedes E-Class)',
    capacity: 'Up to 4 Guests',
    ratePerDay: 11500,
  },
  {
    id: 'traveller',
    name: 'Tempo Traveller (12–17 Seater)',
    capacity: 'Up to 17 Guests',
    ratePerDay: 6800,
  },
  {
    id: 'tourist-bus',
    name: 'Luxury AC Tourist Coach (25–45 Seater)',
    capacity: 'Up to 45 Guests',
    ratePerDay: 13500,
  },
];

export const mealPlans = [
  { id: 'cp', label: 'Breakfast Only (CP)', ratePerPersonPerDay: 350 },
  { id: 'map', label: 'Breakfast & Dinner (MAP)', ratePerPersonPerDay: 950 },
  { id: 'ap', label: 'All Meals Included (AP)', ratePerPersonPerDay: 1550 },
];
