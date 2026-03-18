/**
 * Centralized icon utility for FontAwesome icons used throughout the app
 * Provides consistent icon classes for amenities, locations, house rules, and other UI elements
 */

// Amenity icons
export const AMENITY_ICONS = {
  'Wi-Fi': 'fa-solid fa-wifi',
  'Kitchen': 'fa-solid fa-utensils',
  'Air conditioning': 'fa-solid fa-snowflake',
  'Heating': 'fa-solid fa-fire',
  'Washer': 'fa-solid fa-tshirt',
  'Dryer': 'fa-solid fa-tint',
  'Essentials': 'fa-solid fa-box-open',
  'Hair dryer': 'fa-solid fa-wind',
  'Iron': 'fa-solid fa-shirt',
  'Laptop-friendly workspace': 'fa-solid fa-laptop',
  'TV': 'fa-solid fa-tv',
  'Cable TV': 'fa-solid fa-plug',
  'Free parking on premises': 'fa-solid fa-parking',
  'Elevator': 'fa-solid fa-elevator',
  'Buzzer/wireless intercom': 'fa-solid fa-bell',
  'Smoke detector': 'fa-solid fa-smoking-ban',
  'Carbon monoxide detector': 'fa-solid fa-exclamation-triangle',
  'First aid kit': 'fa-solid fa-medkit',
  'Fire extinguisher': 'fa-solid fa-fire-extinguisher',
  'Gym': 'fa-solid fa-dumbbell',
  'Pool': 'fa-solid fa-swimming-pool',
  'Hot tub': 'fa-solid fa-hot-tub',
  'Beach access': 'fa-solid fa-umbrella-beach',
  'Fireplace': 'fa-solid fa-fire',
  'Patio or balcony': 'fa-solid fa-home',
  'BBQ grill': 'fa-solid fa-utensils',
  'Hiking trails nearby': 'fa-solid fa-mountain',
  'Outdoor shower': 'fa-solid fa-shower',
  'Concierge': 'fa-solid fa-concierge-bell',
  'Doorman': 'fa-solid fa-user-tie',
  'Art supplies': 'fa-solid fa-palette',
  'Musical instruments': 'fa-solid fa-music',
  'Ski-in/Ski-out access': 'fa-solid fa-skiing'
};

// House rule icons
export const HOUSE_RULE_ICONS = {
  'No smoking': 'fa-solid fa-smoking-ban',
  'No pets': 'fa-solid fa-ban',
  'Pets allowed': 'fa-solid fa-paw',
  'No parties or events': 'fa-solid fa-glass-cheers',
  'Check-in after 3:00 PM': 'fa-solid fa-clock',
  'Check-in after 4:00 PM': 'fa-solid fa-clock',
  'Check-out before 10:00 AM': 'fa-solid fa-sign-out-alt',
  'Check-out before 11:00 AM': 'fa-solid fa-sign-out-alt'
};

// Location and general icons
export const GENERAL_ICONS = {
  location: 'fa-solid fa-map-marker-alt',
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
  return AMENITY_ICONS[amenityName] || 'fas fa-question-circle'; // Default fallback
};

/**
 * Hook to get icon class for house rules
 * @param {string} ruleName - The name of the house rule
 * @returns {string} FontAwesome icon class
 */
export const getHouseRuleIcon = (ruleName) => {
  return HOUSE_RULE_ICONS[ruleName] || 'fas fa-question-circle'; // Default fallback
};

/**
 * Hook to get general icon classes
 * @param {string} iconName - The name of the icon
 * @returns {string} FontAwesome icon class
 */
export const getIcon = (iconName) => {
  return GENERAL_ICONS[iconName] || 'fas fa-question-circle'; // Default fallback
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