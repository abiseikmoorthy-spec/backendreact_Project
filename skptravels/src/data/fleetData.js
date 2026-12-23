import hatchbackImg from '../assets/hatchback.jpg';
import sedanImg from '../assets/sedan.jpg';
import suvImg from '../assets/suv.jpg';
import luxuryImg from '../assets/luxury.jpg';
import travellerImg from '../assets/traveller.jpg';
import minibusImg from '../assets/minibus.jpg';
import bus25Img from '../assets/bus25.jpg';
import bus35Img from '../assets/bus35.jpg';
import bus45Img from '../assets/bus45.jpg';
import luxuryCoachImg from '../assets/luxury-coach.jpg';
import sleeperBusImg from '../assets/sleeper-bus.jpg';

export const pickupLocations = [
  'Chennai',
  'Coimbatore',
  'Madurai',
  'Tiruchirappalli (Trichy)',
  'Salem',
  'Bengaluru',
];

export const dropDestinations = [
  'Ooty',
  'Kodaikanal',
  'Madurai',
  'Rameswaram',
  'Kanyakumari',
  'Yercaud',
  'Thanjavur',
  'Chennai',
];

export const pickupTimes = [
  '05:30 AM',
  '06:30 AM',
  '08:00 AM',
  '09:30 AM',
  '11:00 AM',
  '02:00 PM',
  '06:00 PM',
  '09:30 PM',
];

const routeDistanceMap = {
  'Chennai|Ooty': 556,
  'Chennai|Kodaikanal': 528,
  'Chennai|Madurai': 462,
  'Chennai|Rameswaram': 572,
  'Chennai|Kanyakumari': 705,
  'Chennai|Yercaud': 362,
  'Chennai|Thanjavur': 345,
  'Coimbatore|Ooty': 86,
  'Coimbatore|Kodaikanal': 176,
  'Coimbatore|Madurai': 212,
  'Coimbatore|Rameswaram': 380,
  'Coimbatore|Kanyakumari': 442,
  'Coimbatore|Yercaud': 195,
  'Coimbatore|Thanjavur': 272,
  'Coimbatore|Chennai': 506,
  'Madurai|Ooty': 286,
  'Madurai|Kodaikanal': 116,
  'Madurai|Rameswaram': 173,
  'Madurai|Kanyakumari': 245,
  'Madurai|Yercaud': 268,
  'Madurai|Thanjavur': 188,
  'Madurai|Chennai': 462,
  'Tiruchirappalli (Trichy)|Ooty': 298,
  'Tiruchirappalli (Trichy)|Kodaikanal': 196,
  'Tiruchirappalli (Trichy)|Madurai': 138,
  'Tiruchirappalli (Trichy)|Rameswaram': 232,
  'Tiruchirappalli (Trichy)|Kanyakumari': 375,
  'Tiruchirappalli (Trichy)|Yercaud': 168,
  'Tiruchirappalli (Trichy)|Thanjavur': 58,
  'Tiruchirappalli (Trichy)|Chennai': 332,
  'Salem|Ooty': 245,
  'Salem|Kodaikanal': 264,
  'Salem|Yercaud': 32,
  'Salem|Madurai': 238,
  'Salem|Chennai': 342,
  'Bengaluru|Ooty': 278,
  'Bengaluru|Kodaikanal': 465,
  'Bengaluru|Yercaud': 228,
  'Bengaluru|Chennai': 348,
};

export const estimateRouteDistanceKm = (pickup, destination) => {
  if (!pickup || !destination) return 260;
  if (pickup === destination) return 120;
  return (
    routeDistanceMap[`${pickup}|${destination}`] ||
    routeDistanceMap[`${destination}|${pickup}`] ||
    290
  );
};

export const carCategories = [
  'All',
  'Hatchback',
  'Sedan',
  'SUV',
  'Luxury Car',
  'Tempo Traveller',
];

export const carFleetData = [
  {
    id: 'car-hatchback',
    name: 'Hyundai i20 / Swift Executive',
    category: 'Hatchback',
    image: hatchbackImg,
    seats: 4,
    seatingLabel: '4 Passengers + Chauffeur',
    ac: 'Climate Control AC',
    luggage: '2 Medium Bags',
    pricePerKm: 13,
    driverBata: 400,
    highlights: [
      'Compact Hill-Ghat Agility',
      'Music & USB Charging',
      'Ideal for Couples',
    ],
  },
  {
    id: 'car-sedan',
    name: 'Maruti Dzire / Honda Amaze',
    category: 'Sedan',
    image: sedanImg,
    seats: 4,
    seatingLabel: '4 Passengers + Chauffeur',
    ac: 'Dual-Vent Cabin AC',
    luggage: '3 Large Suitcases',
    pricePerKm: 15,
    driverBata: 450,
    highlights: [
      'Plush Rear Legroom',
      'Separate Boot Space',
      'Airport & Temple Favorite',
    ],
  },
  {
    id: 'car-suv',
    name: 'Toyota Innova Crysta',
    category: 'SUV',
    image: suvImg,
    seats: 7,
    seatingLabel: '7 Passengers + Chauffeur',
    ac: 'Dual-Zone Rear AC',
    luggage: '5 Large Bags',
    pricePerKm: 21,
    driverBata: 550,
    highlights: [
      'Captain Seats Option',
      'Highway & Nilgiri Comfort',
      'Family Bestseller',
    ],
  },
  {
    id: 'car-luxury',
    name: 'Mercedes-Benz E-Class',
    category: 'Luxury Car',
    image: luxuryImg,
    seats: 4,
    seatingLabel: '4 Passengers + Chauffeur',
    ac: '4-Zone Thermotronic AC',
    luggage: '3 Suitcases',
    pricePerKm: 48,
    driverBata: 900,
    highlights: [
      'Nappa Leather Lounge',
      'VIP Uniformed Chauffeur',
      'Executive & Wedding Class',
    ],
  },
  {
    id: 'car-traveller-12',
    name: 'Force Traveller 12-Seater',
    category: 'Tempo Traveller',
    image: travellerImg,
    seats: 12,
    seatingLabel: '12 Passengers + Chauffeur',
    ac: 'High-Flow Roof AC',
    luggage: '10 Large Bags',
    pricePerKm: 28,
    driverBata: 700,
    highlights: [
      'Pushback Reclining Seats',
      'Wide Panoramic Windows',
      'Dedicated Roof Carrier',
    ],
  },
  {
    id: 'car-traveller-17',
    name: 'Force Urbania 17-Seater',
    category: 'Tempo Traveller',
    image: travellerImg,
    seats: 17,
    seatingLabel: '17 Passengers + Chauffeur',
    ac: 'Individual Louvered AC',
    luggage: '14 Suitcases',
    pricePerKm: 33,
    driverBata: 750,
    highlights: [
      'Monocoque Smooth Ride',
      'Individual USB-C Ports',
      'Ideal for Joint Families',
    ],
  },
];

export const busCategories = [
  'All',
  'Mini Bus',
  '25 Seater',
  '35 Seater',
  '45 Seater',
  'Luxury AC Coach',
  'Sleeper Bus',
];

export const busFleetData = [
  {
    id: 'bus-mini',
    name: 'Executive 18-Seater Mini Bus',
    category: 'Mini Bus',
    image: minibusImg,
    capacity: 18,
    layoutType: '2x1',
    pricePerKm: 34,
    seatPrice: 790,
    driverBata: 800,
    facilities: [
      'High-Output AC',
      'Pushback Seats',
      'USB Charging',
      'Overhead Racks',
      'First-Aid Kit',
    ],
    bookedSeats: ['1A', '1B', '3C', '4A'],
  },
  {
    id: 'bus-25',
    name: '25 Seater Tourist Pushback Coach',
    category: '25 Seater',
    image: bus25Img,
    capacity: 25,
    layoutType: '2x2-25',
    pricePerKm: 40,
    seatPrice: 890,
    driverBata: 900,
    facilities: [
      'Dual-Compressor AC',
      'Reclining Seats',
      'LED TV & Audio',
      'GPS Live Tracking',
      'Luggage Bay',
    ],
    bookedSeats: ['1A', '1B', '2C', '2D', '4B', '5A'],
  },
  {
    id: 'bus-35',
    name: '35 Seater Executive AC Coach',
    category: '35 Seater',
    image: bus35Img,
    capacity: 35,
    layoutType: '2x2-35',
    pricePerKm: 46,
    seatPrice: 950,
    driverBata: 1000,
    facilities: [
      'Climate Control AC',
      'Air Suspension',
      'Reading Lamps',
      'PA Mic System',
      'Under-Floor Boot',
    ],
    bookedSeats: ['1A', '1D', '2B', '3C', '3D', '5A', '6B', '7C'],
  },
  {
    id: 'bus-45',
    name: '45 Seater BharatBenz Highway Coach',
    category: '45 Seater',
    image: bus45Img,
    capacity: 45,
    layoutType: '2x2-45',
    pricePerKm: 54,
    seatPrice: 1050,
    driverBata: 1200,
    facilities: [
      'Carrier AC',
      'Calf-Rest Recliners',
      'Onboard Wi-Fi',
      '2x LED Screens',
      'Dual Drivers',
    ],
    bookedSeats: ['1A', '1B', '2C', '3A', '4D', '5B', '5C', '8A', '9D'],
  },
  {
    id: 'bus-luxury-coach',
    name: 'Volvo 9600 Multi-Axle Luxury Coach',
    category: 'Luxury AC Coach',
    image: luxuryCoachImg,
    capacity: 45,
    layoutType: '2x2-45',
    pricePerKm: 68,
    seatPrice: 1450,
    driverBata: 1400,
    facilities: [
      'Whisper-Quiet AC',
      'Semi-Sleeper Recliners',
      'High-Speed Wi-Fi',
      'USB-C Ports',
      'Chiller Box',
      'Pneumatic Suspension',
    ],
    bookedSeats: ['1C', '1D', '2A', '2B', '4C', '6A', '6B', '7D', '10A'],
  },
  {
    id: 'bus-sleeper',
    name: 'Tamil Nadu AC Sleeper Coach',
    category: 'Sleeper Bus',
    image: sleeperBusImg,
    capacity: 30,
    layoutType: 'sleeper',
    pricePerKm: 62,
    seatPrice: 1350,
    driverBata: 1300,
    facilities: [
      'Individual Berth AC',
      'Privacy Curtains',
      'Fresh Linen & Pillow',
      'Reading Lamps',
      'USB Charging',
      'CCTV Security',
    ],
    bookedSeats: ['L1', 'L4', 'L7', 'L12', 'U2', 'U5', 'U9', 'U14'],
  },
];
