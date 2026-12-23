export const offersCatalog = [
  {
    id: 'offer-first-booking',
    category: 'Welcome Privilege',
    title: 'First Booking',
    discountLabel: '15% OFF',
    couponCode: 'SKPNEW15',
    minBooking: '₹3,000',
    expiryDate: '2027-12-31',
    description:
      'Start your first Tamil Nadu journey with SKP Travels—valid on Car Rentals, Tourist Buses, and Tour Packages.',
    recommendedRoute: '/packages',
  },
  {
    id: 'offer-family-trip',
    category: 'Family & Group',
    title: 'Family Trip',
    discountLabel: '20% OFF',
    couponCode: 'FAMILY20',
    minBooking: '₹15,000',
    expiryDate: '2027-12-31',
    description:
      'Save big on multi-day Ooty, Kodaikanal, and Madurai–Rameswaram family itineraries or Innova & coach charters.',
    recommendedRoute: '/packages',
  },
  {
    id: 'offer-weekend-special',
    category: 'Weekend Escapes',
    title: 'Weekend Special',
    discountLabel: '10% OFF',
    couponCode: 'WEEKEND10',
    minBooking: '₹2,500',
    expiryDate: '2027-12-31',
    description:
      'Ideal for 2-day Yercaud, Mahabalipuram, Pondicherry, and Rameswaram weekend trips with chauffeur-driven cars.',
    recommendedRoute: '/car-booking',
  },
  {
    id: 'offer-festival',
    category: 'Seasonal Celebration',
    title: 'Festival Offers',
    discountLabel: '15% OFF',
    couponCode: 'FESTIVAL15',
    minBooking: '₹5,000',
    expiryDate: '2027-12-31',
    description:
      'Celebrate Pongal, Deepavali, and Karthigai Deepam with special savings across temple circuits and luxury coaches.',
    recommendedRoute: '/bus-booking',
  },
  {
    id: 'offer-early-bird',
    category: 'Advance Planner',
    title: 'Early Bird Discounts',
    discountLabel: '12% OFF',
    couponCode: 'EARLYBIRD12',
    minBooking: '₹4,000',
    expiryDate: '2027-12-31',
    description:
      'Lock in your Nilgiri summer or winter holiday early for guaranteed resort views and 12% instant fare savings.',
    recommendedRoute: '/packages',
  },
];

export const REWARD_RULES = {
  pointsPerHundredRupees: 10,
  firstBookingBonus: 250,
  birthdayBonus: 500,
  referralBonus: 300,
  rupeeValuePerPoint: 1,
};
