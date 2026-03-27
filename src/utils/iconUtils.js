/**
 * Centralized icon utility for FontAwesome icons used throughout the app
 * Provides consistent icon classes for amenities, locations, house rules, and other UI elements
 */

// Amenity icons
export const AMENITY_ICONS = {
  WiFi: 'fa-solid fa-wifi',
  Kitchen: 'fa-solid fa-utensils',
  Ac: 'fa-solid fa-snowflake',
  Heating: 'fa-solid fa-fire',
  Washer: 'fa-solid fa-tshirt',
  Dryer: 'fa-solid fa-tint',
  Essentials: 'fa-solid fa-box-open',
  HairDryer: 'fa-solid fa-wind',
  Iron: 'fa-solid fa-shirt',
  LaptopFriendlyWorkspace: 'fa-solid fa-laptop',
  TV: 'fa-solid fa-tv',
  CableTV: 'fa-solid fa-plug',
  FreeParking: 'fa-solid fa-parking',
  Elevator: 'fa-solid fa-elevator',
  Buzzer: 'fa-solid fa-bell',
  SmokeDetector: 'fa-solid fa-smoking-ban',
  'Carbon monoxide detector': 'fa-solid fa-exclamation-triangle',
  FirstAid: 'fa-solid fa-medkit',
  FireExtinguisher: 'fa-solid fa-fire-extinguisher',
  Gym: 'fas fa-dumbbell',
  Pool: 'fa-solid fa-swimming-pool',
  HotTub: 'fa-solid fa-hot-tub',
  BeachAccess: 'fa-solid fa-umbrella-beach',
  Fireplace: 'fa-solid fa-fire',
  Patio: 'fa-solid fa-home',
  grill: 'fa-solid fa-utensils',
  Hikingnearby: 'fa-solid fa-mountain',
  OutdoorShower: 'fa-solid fa-shower',
  Concierge: 'fa-solid fa-concierge-bell',
  Doorman: 'fa-solid fa-user-tie',
  'Art supplies': 'fa-solid fa-palette',
  'Musical instruments': 'fa-solid fa-music',
  'Ski-in/Ski-out access': 'fa-solid fa-skiing'
};

// House rule icons
export const HOUSE_RULE_ICONS = {
  NoSmoking: 'fa-solid fa-smoking-ban',
  Nopets: 'fa-solid fa-ban',
  pets: 'fa-solid fa-paw',
  'No parties or events': 'fa-solid fa-glass-cheers',
  'Check-in after 3:00 PM': 'fa-solid fa-clock',
  'Check-in after 4:00 PM': 'fa-solid fa-clock',
  'Check-out before 10:00 AM': 'fa-solid fa-sign-out-alt',
  'Check-out before 11:00 AM': 'fa-solid fa-sign-out-alt'
};

// Location and general icons
export const GENERAL_ICONS = {
  location: 'fa-solid fa-map-marker-alt',
  Ac: 'fas fa-snowflake',
  WiFi: 'fa-solid fa-wifi',
  star: 'fa-solid fa-star',
  heart: 'fa-solid fa-heart',
  user: 'fa-solid fa-user',
  calendar: 'fa-solid fa-calendar',
  clock: 'fa-solid fa-clock',
  dollar: 'fa-solid fa-dollar-sign',
  search: 'fa-solid fa-search',
  filter: 'fa-solid fa-filter',
  menu: 'fa-solid fa-bars',
  close: 'fa-solid fa-times',
  check: 'fa-solid fa-check',
  exclamation: 'fa-solid fa-exclamation-triangle',
  info: 'fa-solid fa-info-circle',
  home: 'fa-solid fa-home',
  bed: 'fa-solid fa-bed',
  bath: 'fa-solid fa-bath',
  guests: 'fa-solid fa-users',
  wifi: 'fa-solid fa-wifi',
  parking: 'fa-solid fa-parking',
  pet: 'fa-solid fa-paw',
  ban: 'fa-solid fa-ban',
  smoking: 'fa-solid fa-smoking',
  tag: 'fa-solid fa-tag',
  globe: 'fa-solid fa-globe',
  phone: 'fa-solid fa-phone',
  email: 'fas fa-envelope',
  logo: "fa-brands fa-airbnb"
};

/**
 * Hook to get icon class for amenities
 * @param {string} amenityName - The name of the amenity
 * @returns {string} FontAwesome icon class
 */
export const getAmenityIcon = (amenityName) => {
  const key = resolveAmenityKey(amenityName);
  return AMENITY_ICONS[key] || 'fas fa-question-circle'; // Default fallback
};

/**
 * Hook to get icon class for house rules
 * @param {string} ruleName - The name of the house rule
 * @returns {string} FontAwesome icon class
 */
export const getHouseRuleIcon = (ruleName) => {
  const key = resolveHouseRuleKey(ruleName);
  return HOUSE_RULE_ICONS[key] || 'fas fa-question-circle'; // Default fallback
};

/**
 * Hook to get general icon classes
 * @param {string} iconName - The name of the icon
 * @returns {string} FontAwesome icon class
 */
export const getIcon = (iconName) => {
  const normalized = normalize(iconName);
  const alias = GENERAL_ICON_ALIASES[normalized];
  const key = alias || iconName;
  return GENERAL_ICONS[key] || 'fas fa-question-circle'; // Default fallback
};

// --- Normalization & alias helpers ---
const normalize = (str = '') => String(str).toLowerCase().replace(/[^a-z0-9]/g, '');

// Map common variants/typos from mock data to canonical keys used above
const AMENITY_ALIASES = {
  wifi: 'WiFi',
  'wifi': 'WiFi',
  'wif i': 'WiFi',
  'wi-fi': 'WiFi',
  kitchen: 'Kitchen',
  ac: 'Ac',
  airconditioning: 'Ac',
  'air conditioning': 'Ac',
  heating: 'Heating',
  washer: 'Washer',
  dryer: 'Dryer',
  essentials: 'Essentials',
  'hairdryer': 'HairDryer',
  'hair dryer': 'HairDryer',
  iron: 'Iron',
  laptopfriendlyworkspace: 'LaptopFriendlyWorkspace',
  laptopfriendlysorkspace: 'LaptopFriendlyWorkspace',
  'laptop-friendly workspace': 'LaptopFriendlyWorkspace',
  tv: 'TV',
  cabletv: 'CableTV',
  'cable tv': 'CableTV',
  freeparking: 'FreeParkin',
  'free parking on premises': 'FreeParkin',
  elevator: 'Elevator',
  buzzer: 'Buzzer',
  'buzzer/wireless intercom': 'Buzzer',
  smokedetector: 'SmokeDetector',
  'smoke detector': 'SmokeDetector',
  carbonmonoxidedetector: 'Carbon monoxide detector',
  'carbon monoxide detector': 'Carbon monoxide detector',
  'firstaidkit': 'FirstAid',
  'first aid kit': 'FirstAid',
  fireextinguisher: 'FireExtinguisher',
  gym: 'Gym',
  pool: 'Pool',
  hottub: 'HotTub',
  'hot tub': 'HotTub',
  beachaccess: 'BeachAccess',
  fireplace: 'Fireplace',
  patio: 'Patio',
  'patio or balcony': 'Patio',
  bbq: 'grill',
  'bbq grill': 'grill',
  hikingtrailsnearby: 'Hikingnearby',
  'hiking trails nearby': 'Hikingnearby',
  outdoorshower: 'OutdoorShower',
  concierge: 'Concierge',
  doorman: 'Doorman',
  'art supplies': 'Art supplies',
  'musical instruments': 'Musical instruments',
  'skiin/skioutaccess': 'Ski-in/Ski-out access',
  'ski-in/ski-out access': 'Ski-in/Ski-out access'
};

const HOUSE_RULE_ALIASES = {
  nosmoking: 'NoSmoking',
  'no smoking': 'NoSmoking',
  nopets: 'Nopets',
  'no pets': 'Nopets',
  petsallowed: 'pets',
  'pets allowed': 'pets',
  'no parties or events': 'No parties or events',
  'checkinafter3:00pm': 'Check-in after 3:00 PM',
  'checkinafter4:00pm': 'Check-in after 4:00 PM',
  'checkoutbefore10:00am': 'Check-out before 10:00 AM',
  'checkoutbefore11:00am': 'Check-out before 11:00 AM'
};

const GENERAL_ICON_ALIASES = {
  wifi: 'wifi',
  pet: 'pet',
  parking: 'parking',
  star: 'star',
  home: 'home',
  bed: 'bed',
  bath: 'bath',
  guests: 'guests',
  dollar: 'dollar'
};

const resolveAmenityKey = (name) => {
  if (!name) return name;
  const n = normalize(name);
  return AMENITY_ALIASES[n] || name;
};

const resolveHouseRuleKey = (name) => {
  if (!name) return name;
  const n = normalize(name);
  return HOUSE_RULE_ALIASES[n] || name;
};

/**
 * Utility function to get icon with custom styling
 * @param {string} iconClass - The FontAwesome icon class
 * @param {object} options - Additional styling options
 * @returns {object} Object with icon class and styles
 */
export const getIconWithStyle = (iconClass, options = {}) => {
  const { size = '', color = '', additionalClasses = '' } = options;
  return {
    className: `${iconClass} ${size} ${color} ${additionalClasses}`.trim(),
    style: options.style || {}
  };
};

// Export all icons as a single object for convenience
export const ICONS = {
  ...AMENITY_ICONS,
  ...HOUSE_RULE_ICONS,
  ...GENERAL_ICONS
};