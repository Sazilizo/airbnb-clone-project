const apartment1 = new URL("./assets/apartment_1.webp", import.meta.url).href;
const apartment4 = new URL("./assets/apartment_4.avif", import.meta.url).href;
const apartment5 = new URL("./assets/apartment_5.avif", import.meta.url).href;
const apartment6 = new URL("./assets/apartment_6.avif", import.meta.url).href;
const apartment7 = new URL("./assets/apartment_7.avif", import.meta.url).href;
const apartment8 = new URL("./assets/apartment_8.avif", import.meta.url).href;
const apartment9 = new URL("./assets/apartment_9.avif", import.meta.url).href;
const apartment10 = new URL("./assets/apartment_10.webp", import.meta.url).href;

export const mockProperties = [
  {
    id: 1,
    title: "Cozy Studio in Downtown",
    description: "A charming studio apartment in the heart of the city, perfect for solo travelers or couples. Features modern amenities and easy access to public transport.",
    pricePerNight: 85,
    currency: "USD",
    location: {
      city: "New York",
      state: "NY",
      country: "USA",
      neighborhood: "Manhattan",
      latitude: 40.7128,
      longitude: -74.0060,
      icon: "fa-solid fa-map-marker-alt"
    },
    host: {
      name: "Alex Johnson",
      bio: "I'm a local artist who loves sharing my city with visitors. I've been hosting for 3 years and enjoy meeting people from all over the world.",
      profilePicture: "", // Placeholder for image URL
      isSuperhost: true,
      responseRate: 98,
      responseTime: "within an hour"
    },
    propertyType: "Entire apartment",
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    beds: 1,
    amenities: [
      { name: "Wi-Fi", icon: "fa-solid fa-wifi" },
      { name: "Kitchen", icon: "fa-solid fa-utensils" },
      { name: "Air conditioning", icon: "fa-solid fa-snowflake" },
      { name: "Heating", icon: "fa-solid fa-fire" },
      { name: "Washer", icon: "fa-solid fa-tshirt" },
      { name: "Dryer", icon: "fa-solid fa-tint" },
      { name: "Essentials", icon: "fa-solid fa-box-open" },
      { name: "Hair dryer", icon: "fa-solid fa-wind" },
      { name: "Iron", icon: "fa-solid fa-shirt" },
      { name: "Laptop-friendly workspace", icon: "fa-solid fa-laptop" },
      { name: "TV", icon: "fa-solid fa-tv" },
      { name: "Cable TV", icon: "fa-solid fa-plug" },
      { name: "Free parking on premises", icon: "fa-solid fa-parking" },
      { name: "Elevator", icon: "fa-solid fa-elevator" },
      { name: "Buzzer/wireless intercom", icon: "fa-solid fa-bell" },
      { name: "Smoke detector", icon: "fa-solid fa-smoking-ban" },
      { name: "Carbon monoxide detector", icon: "fa-solid fa-exclamation-triangle" },
      { name: "First aid kit", icon: "fa-solid fa-medkit" },
      { name: "Fire extinguisher", icon: "fa-solid fa-fire-extinguisher" }
    ],
    houseRules: [
      { name: "No smoking", icon: "fa-solid fa-smoking-ban" },
      { name: "No pets", icon: "fa-solid fa-ban" },
      { name: "No parties or events", icon: "fa-solid fa-glass-cheers" },
      { name: "Check-in after 3:00 PM", icon: "fa-solid fa-clock" },
      { name: "Check-out before 11:00 AM", icon: "fa-solid fa-sign-out-alt" }
    ],
    areaDescription: "Located in the vibrant downtown area, you're just steps away from world-class restaurants, museums, and shopping. Central Park is a 10-minute walk, and Times Square is 15 minutes by subway.",
    reviews: [
      {
        id: 1,
        reviewer: "Sarah M.",
        rating: 5,
        comment: "Perfect location and very clean. Alex was a great host!",
        date: "2023-10-15"
      },
      {
        id: 2,
        reviewer: "Mike T.",
        rating: 4,
        comment: "Great stay, but the bed was a bit firm.",
        date: "2023-09-22"
      }
    ],
    photo: apartment1,
    mainImage: apartment1,
    images: [apartment1, apartment4, apartment5],
    availability: {
      checkIn: "2024-01-01",
      checkOut: "2024-12-31"
    },
    cancellationPolicy: "Moderate"
  },
  {
    id: 2,
    title: "Spacious 2BR Loft with City Views",
    description: "Experience urban living in this spacious 2-bedroom loft with stunning city skyline views. Ideal for families or small groups.",
    pricePerNight: 150,
    currency: "USD",
    location: {
      city: "Los Angeles",
      state: "CA",
      country: "USA",
      neighborhood: "Hollywood",
      latitude: 34.0522,
      longitude: -118.2437,
      icon: "fa-solid fa-map-marker-alt"
    },
    host: {
      name: "Maria Garcia",
      bio: "Film producer and avid traveler. I love hosting because it allows me to share my passion for LA with guests from around the globe.",
      profilePicture: "",
      isSuperhost: false,
      responseRate: 95,
      responseTime: "within a few hours"
    },
    propertyType: "Entire loft",
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    beds: 2,
    amenities: [
      { name: "Wi-Fi", icon: "fa-solid fa-wifi" },
      { name: "Kitchen", icon: "fa-solid fa-utensils" },
      { name: "Air conditioning", icon: "fa-solid fa-snowflake" },
      { name: "Heating", icon: "fa-solid fa-fire" },
      { name: "Washer", icon: "fa-solid fa-tshirt" },
      { name: "Dryer", icon: "fa-solid fa-tint" },
      { name: "Essentials", icon: "fa-solid fa-box-open" },
      { name: "Hair dryer", icon: "fa-solid fa-wind" },
      { name: "Iron", icon: "fa-solid fa-shirt" },
      { name: "Laptop-friendly workspace", icon: "fa-solid fa-laptop" },
      { name: "TV", icon: "fa-solid fa-tv" },
      { name: "Cable TV", icon: "fa-solid fa-plug" },
      { name: "Free parking on premises", icon: "fa-solid fa-parking" },
      { name: "Gym", icon: "fa-solid fa-dumbbell" },
      { name: "Pool", icon: "fa-solid fa-swimming-pool" },
      { name: "Hot tub", icon: "fa-solid fa-hot-tub" },
      { name: "Smoke detector", icon: "fa-solid fa-smoking-ban" },
      { name: "Carbon monoxide detector", icon: "fa-solid fa-exclamation-triangle" },
      { name: "First aid kit", icon: "fa-solid fa-medkit" },
      { name: "Fire extinguisher", icon: "fa-solid fa-fire-extinguisher" }
    ],
    houseRules: [
      { name: "No smoking", icon: "fa-solid fa-smoking-ban" },
      { name: "Pets allowed", icon: "fa-solid fa-paw" },
      { name: "No parties or events", icon: "fa-solid fa-glass-cheers" },
      { name: "Check-in after 4:00 PM", icon: "fa-solid fa-clock" },
      { name: "Check-out before 10:00 AM", icon: "fa-solid fa-sign-out-alt" }
    ],
    areaDescription: "Nestled in the heart of Hollywood, you're close to the Walk of Fame, major studios, and trendy restaurants. Griffith Observatory is just a short drive away.",
    reviews: [
      {
        id: 3,
        reviewer: "John D.",
        rating: 5,
        comment: "Amazing views and very comfortable. Highly recommend!",
        date: "2023-11-05"
      }
    ],
    photo: apartment4,
    mainImage: apartment4,
    images: [apartment4, apartment5, apartment6],
    availability: {
      checkIn: "2024-01-01",
      checkOut: "2024-12-31"
    },
    cancellationPolicy: "Flexible"
  },
  {
    id: 3,
    title: "Charming Cottage by the Lake",
    description: "Escape to this peaceful cottage surrounded by nature. Perfect for a relaxing getaway with loved ones.",
    pricePerNight: 120,
    currency: "USD",
    location: {
      city: "Asheville",
      state: "NC",
      country: "USA",
      neighborhood: "Blue Ridge Mountains",
      latitude: 35.5951,
      longitude: -82.5515,
      icon: "fa-solid fa-map-marker-alt"
    },
    host: {
      name: "David Smith",
      bio: "Nature enthusiast and outdoor guide. I created this space to share the beauty of the mountains with fellow adventurers.",
      profilePicture: "",
      isSuperhost: true,
      responseRate: 100,
      responseTime: "within an hour"
    },
    propertyType: "Entire cottage",
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
    beds: 2,
    amenities: [
      { name: "Wi-Fi", icon: "fa-solid fa-wifi" },
      { name: "Kitchen", icon: "fa-solid fa-utensils" },
      { name: "Heating", icon: "fa-solid fa-fire" },
      { name: "Washer", icon: "fa-solid fa-tshirt" },
      { name: "Essentials", icon: "fa-solid fa-box-open" },
      { name: "Hair dryer", icon: "fa-solid fa-wind" },
      { name: "Iron", icon: "fa-solid fa-shirt" },
      { name: "Laptop-friendly workspace", icon: "fa-solid fa-laptop" },
      { name: "TV", icon: "fa-solid fa-tv" },
      { name: "Cable TV", icon: "fa-solid fa-plug" },
      { name: "Free parking on premises", icon: "fa-solid fa-parking" },
      { name: "Fireplace", icon: "fa-solid fa-fire" },
      { name: "Patio or balcony", icon: "fa-solid fa-home" },
      { name: "BBQ grill", icon: "fa-solid fa-utensils" },
      { name: "Smoke detector", icon: "fa-solid fa-smoking-ban" },
      { name: "Carbon monoxide detector", icon: "fa-solid fa-exclamation-triangle" },
      { name: "First aid kit", icon: "fa-solid fa-medkit" },
      { name: "Fire extinguisher", icon: "fa-solid fa-fire-extinguisher" }
    ],
    houseRules: [
      { name: "No smoking", icon: "fa-solid fa-smoking-ban" },
      { name: "Pets allowed", icon: "fa-solid fa-paw" },
      { name: "No parties or events", icon: "fa-solid fa-glass-cheers" },
      { name: "Check-in after 3:00 PM", icon: "fa-solid fa-clock" },
      { name: "Check-out before 11:00 AM", icon: "fa-solid fa-sign-out-alt" }
    ],
    areaDescription: "Located in the scenic Blue Ridge Mountains, enjoy hiking trails, waterfalls, and local breweries. Downtown Asheville is a 20-minute drive.",
    reviews: [
      {
        id: 4,
        reviewer: "Emma L.",
        rating: 5,
        comment: "So peaceful and beautiful. The perfect retreat!",
        date: "2023-10-28"
      },
      {
        id: 5,
        reviewer: "Tom R.",
        rating: 4,
        comment: "Great location, but bring bug spray for summer visits.",
        date: "2023-08-14"
      }
    ],
    photo: apartment5,
    mainImage: apartment5,
    images: [apartment5, apartment6, apartment7],
    availability: {
      checkIn: "2024-01-01",
      checkOut: "2024-12-31"
    },
    cancellationPolicy: "Moderate"
  },
  {
    id: 4,
    title: "Modern Condo with Ocean Views",
    description: "Wake up to breathtaking ocean views in this sleek, modern condo. Steps from the beach and local attractions.",
    pricePerNight: 200,
    currency: "USD",
    location: {
      city: "Miami",
      state: "FL",
      country: "USA",
      neighborhood: "South Beach",
      latitude: 25.7617,
      longitude: -80.1918,
      icon: "fa-solid fa-map-marker-alt"
    },
    host: {
      name: "Isabella Rodriguez",
      bio: "Miami native and entrepreneur. I love hosting because it lets me showcase the vibrant culture and beauty of my city.",
      profilePicture: "",
      isSuperhost: true,
      responseRate: 97,
      responseTime: "within an hour"
    },
    propertyType: "Entire condominium",
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    beds: 2,
    amenities: [
      { name: "Wi-Fi", icon: "fa-solid fa-wifi" },
      { name: "Kitchen", icon: "fa-solid fa-utensils" },
      { name: "Air conditioning", icon: "fa-solid fa-snowflake" },
      { name: "Heating", icon: "fa-solid fa-fire" },
      { name: "Washer", icon: "fa-solid fa-tshirt" },
      { name: "Dryer", icon: "fa-solid fa-tint" },
      { name: "Essentials", icon: "fa-solid fa-box-open" },
      { name: "Hair dryer", icon: "fa-solid fa-wind" },
      { name: "Iron", icon: "fa-solid fa-shirt" },
      { name: "Laptop-friendly workspace", icon: "fa-solid fa-laptop" },
      { name: "TV", icon: "fa-solid fa-tv" },
      { name: "Cable TV", icon: "fa-solid fa-plug" },
      { name: "Free parking on premises", icon: "fa-solid fa-parking" },
      { name: "Pool", icon: "fa-solid fa-swimming-pool" },
      { name: "Hot tub", icon: "fa-solid fa-hot-tub" },
      { name: "Beach access", icon: "fa-solid fa-umbrella-beach" },
      { name: "Smoke detector", icon: "fa-solid fa-smoking-ban" },
      { name: "Carbon monoxide detector", icon: "fa-solid fa-exclamation-triangle" },
      { name: "First aid kit", icon: "fa-solid fa-medkit" },
      { name: "Fire extinguisher", icon: "fa-solid fa-fire-extinguisher" }
    ],
    houseRules: [
      { name: "No smoking", icon: "fa-solid fa-smoking-ban" },
      { name: "No pets", icon: "fa-solid fa-ban" },
      { name: "No parties or events", icon: "fa-solid fa-glass-cheers" },
      { name: "Check-in after 4:00 PM", icon: "fa-solid fa-clock" },
      { name: "Check-out before 11:00 AM", icon: "fa-solid fa-sign-out-alt" }
    ],
    areaDescription: "Right on South Beach, you're minutes from Art Deco architecture, world-class dining, and nightlife. The airport is just 20 minutes away.",
    reviews: [
      {
        id: 6,
        reviewer: "Lisa K.",
        rating: 5,
        comment: "Stunning views and impeccable service. Will definitely return!",
        date: "2023-09-30"
      }
    ],
    photo: apartment6,
    mainImage: apartment6,
    images: [apartment6, apartment7, apartment8],
    availability: {
      checkIn: "2024-01-01",
      checkOut: "2024-12-31"
    },
    cancellationPolicy: "Strict"
  },
  {
    id: 5,
    title: "Rustic Cabin in the Woods",
    description: "Get away from it all in this cozy cabin deep in the forest. Perfect for nature lovers and those seeking solitude.",
    pricePerNight: 95,
    currency: "USD",
    location: {
      city: "Portland",
      state: "OR",
      country: "USA",
      neighborhood: "Forest Park",
      latitude: 45.5152,
      longitude: -122.6784,
      icon: "fa-solid fa-map-marker-alt"
    },
    host: {
      name: "James Wilson",
      bio: "Outdoor enthusiast and photographer. Hosting allows me to share my favorite secluded spots with like-minded travelers.",
      profilePicture: "",
      isSuperhost: false,
      responseRate: 90,
      responseTime: "within a few hours"
    },
    propertyType: "Entire cabin",
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    beds: 1,
    amenities: [
      { name: "Wi-Fi", icon: "fa-solid fa-wifi" },
      { name: "Kitchen", icon: "fa-solid fa-utensils" },
      { name: "Heating", icon: "fa-solid fa-fire" },
      { name: "Essentials", icon: "fa-solid fa-box-open" },
      { name: "Hair dryer", icon: "fa-solid fa-wind" },
      { name: "Iron", icon: "fa-solid fa-shirt" },
      { name: "Laptop-friendly workspace", icon: "fa-solid fa-laptop" },
      { name: "TV", icon: "fa-solid fa-tv" },
      { name: "Cable TV", icon: "fa-solid fa-plug" },
      { name: "Free parking on premises", icon: "fa-solid fa-parking" },
      { name: "Fireplace", icon: "fa-solid fa-fire" },
      { name: "Patio or balcony", icon: "fa-solid fa-home" },
      { name: "BBQ grill", icon: "fa-solid fa-utensils" },
      { name: "Hiking trails nearby", icon: "fa-solid fa-mountain" },
      { name: "Smoke detector", icon: "fa-solid fa-smoking-ban" },
      { name: "Carbon monoxide detector", icon: "fa-solid fa-exclamation-triangle" },
      { name: "First aid kit", icon: "fa-solid fa-medkit" },
      { name: "Fire extinguisher", icon: "fa-solid fa-fire-extinguisher" }
    ],
    houseRules: [
      { name: "No smoking", icon: "fa-solid fa-smoking-ban" },
      { name: "Pets allowed", icon: "fa-solid fa-paw" },
      { name: "No parties or events", icon: "fa-solid fa-glass-cheers" },
      { name: "Check-in after 3:00 PM", icon: "fa-solid fa-clock" },
      { name: "Check-out before 11:00 AM", icon: "fa-solid fa-sign-out-alt" }
    ],
    areaDescription: "Surrounded by lush forests and hiking trails. Portland's city center is about 30 minutes away, offering urban amenities when needed.",
    reviews: [
      {
        id: 7,
        reviewer: "Anna P.",
        rating: 4,
        comment: "Peaceful and charming. The only downside is the drive to town.",
        date: "2023-07-18"
      }
    ],
    photo: apartment7,
    mainImage: apartment7,
    images: [apartment7, apartment8, apartment9],
    availability: {
      checkIn: "2024-01-01",
      checkOut: "2024-12-31"
    },
    cancellationPolicy: "Flexible"
  },
  {
    id: 6,
    title: "Luxury Penthouse Downtown",
    description: "Indulge in luxury living in this stunning penthouse with panoramic city views and top-tier amenities.",
    pricePerNight: 350,
    currency: "USD",
    location: {
      city: "Chicago",
      state: "IL",
      country: "USA",
      neighborhood: "The Loop",
      latitude: 41.8781,
      longitude: -87.6298,
      icon: "fa-solid fa-map-marker-alt"
    },
    host: {
      name: "Robert Chen",
      bio: "Business executive and art collector. I host to provide guests with an unforgettable experience in one of America's greatest cities.",
      profilePicture: "",
      isSuperhost: true,
      responseRate: 99,
      responseTime: "within 30 minutes"
    },
    propertyType: "Entire penthouse",
    bedrooms: 3,
    bathrooms: 3,
    guests: 6,
    beds: 3,
    amenities: [
      { name: "Wi-Fi", icon: "fa-solid fa-wifi" },
      { name: "Kitchen", icon: "fa-solid fa-utensils" },
      { name: "Air conditioning", icon: "fa-solid fa-snowflake" },
      { name: "Heating", icon: "fa-solid fa-fire" },
      { name: "Washer", icon: "fa-solid fa-tshirt" },
      { name: "Dryer", icon: "fa-solid fa-tint" },
      { name: "Essentials", icon: "fa-solid fa-box-open" },
      { name: "Hair dryer", icon: "fa-solid fa-wind" },
      { name: "Iron", icon: "fa-solid fa-shirt" },
      { name: "Laptop-friendly workspace", icon: "fa-solid fa-laptop" },
      { name: "TV", icon: "fa-solid fa-tv" },
      { name: "Cable TV", icon: "fa-solid fa-plug" },
      { name: "Free parking on premises", icon: "fa-solid fa-parking" },
      { name: "Gym", icon: "fa-solid fa-dumbbell" },
      { name: "Pool", icon: "fa-solid fa-swimming-pool" },
      { name: "Hot tub", icon: "fa-solid fa-hot-tub" },
      { name: "Concierge", icon: "fa-solid fa-concierge-bell" },
      { name: "Doorman", icon: "fa-solid fa-user-tie" },
      { name: "Elevator", icon: "fa-solid fa-elevator" },
      { name: "Smoke detector", icon: "fa-solid fa-smoking-ban" },
      { name: "Carbon monoxide detector", icon: "fa-solid fa-exclamation-triangle" },
      { name: "First aid kit", icon: "fa-solid fa-medkit" },
      { name: "Fire extinguisher", icon: "fa-solid fa-fire-extinguisher" }
    ],
    houseRules: [
      { name: "No smoking", icon: "fa-solid fa-smoking-ban" },
      { name: "No pets", icon: "fa-solid fa-ban" },
      { name: "No parties or events", icon: "fa-solid fa-glass-cheers" },
      { name: "Check-in after 4:00 PM", icon: "fa-solid fa-clock" },
      { name: "Check-out before 11:00 AM", icon: "fa-solid fa-sign-out-alt" }
    ],
    areaDescription: "Overlooking the iconic Chicago skyline, you're steps from Millennium Park, the Art Institute, and world-class dining.",
    reviews: [
      {
        id: 8,
        reviewer: "Michael B.",
        rating: 5,
        comment: "Absolutely luxurious. Every detail was perfect!",
        date: "2023-11-12"
      },
      {
        id: 9,
        reviewer: "Sophia W.",
        rating: 5,
        comment: "The views are incredible. Highly recommend for special occasions.",
        date: "2023-10-08"
      }
    ],
    photo: apartment8,
    mainImage: apartment8,
    images: [apartment8, apartment9, apartment10],
    availability: {
      checkIn: "2024-01-01",
      checkOut: "2024-12-31"
    },
    cancellationPolicy: "Strict"
  },
  {
    id: 7,
    title: "Beachfront Bungalow",
    description: "Wake up to the sound of waves in this charming beachfront bungalow. The ultimate coastal retreat.",
    pricePerNight: 180,
    currency: "USD",
    location: {
      city: "San Diego",
      state: "CA",
      country: "USA",
      neighborhood: "La Jolla",
      latitude: 32.8328,
      longitude: -117.2713,
      icon: "fa-solid fa-map-marker-alt"
    },
    host: {
      name: "Elena Martinez",
      bio: "Marine biologist and surfer. I love sharing my coastal paradise with guests who appreciate nature and adventure.",
      profilePicture: "",
      isSuperhost: true,
      responseRate: 96,
      responseTime: "within an hour"
    },
    propertyType: "Entire bungalow",
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    beds: 2,
    amenities: [
      { name: "Wi-Fi", icon: "fa-solid fa-wifi" },
      { name: "Kitchen", icon: "fa-solid fa-utensils" },
      { name: "Air conditioning", icon: "fa-solid fa-snowflake" },
      { name: "Heating", icon: "fa-solid fa-fire" },
      { name: "Washer", icon: "fa-solid fa-tshirt" },
      { name: "Dryer", icon: "fa-solid fa-tint" },
      { name: "Essentials", icon: "fa-solid fa-box-open" },
      { name: "Hair dryer", icon: "fa-solid fa-wind" },
      { name: "Iron", icon: "fa-solid fa-shirt" },
      { name: "Laptop-friendly workspace", icon: "fa-solid fa-laptop" },
      { name: "TV", icon: "fa-solid fa-tv" },
      { name: "Cable TV", icon: "fa-solid fa-plug" },
      { name: "Free parking on premises", icon: "fa-solid fa-parking" },
      { name: "Beach access", icon: "fa-solid fa-umbrella-beach" },
      { name: "Patio or balcony", icon: "fa-solid fa-home" },
      { name: "BBQ grill", icon: "fa-solid fa-utensils" },
      { name: "Outdoor shower", icon: "fa-solid fa-shower" },
      { name: "Smoke detector", icon: "fa-solid fa-smoking-ban" },
      { name: "Carbon monoxide detector", icon: "fa-solid fa-exclamation-triangle" },
      { name: "First aid kit", icon: "fa-solid fa-medkit" },
      { name: "Fire extinguisher", icon: "fa-solid fa-fire-extinguisher" }
    ],
    houseRules: [
      { name: "No smoking", icon: "fa-solid fa-smoking-ban" },
      { name: "Pets allowed", icon: "fa-solid fa-paw" },
      { name: "No parties or events", icon: "fa-solid fa-glass-cheers" },
      { name: "Check-in after 3:00 PM", icon: "fa-solid fa-clock" },
      { name: "Check-out before 11:00 AM", icon: "fa-solid fa-sign-out-alt" }
    ],
    areaDescription: "Direct beach access in the beautiful La Jolla cove. Nearby attractions include the zoo, museums, and hiking trails.",
    reviews: [
      {
        id: 10,
        reviewer: "Carlos S.",
        rating: 5,
        comment: "Paradise on earth! The location is unbeatable.",
        date: "2023-08-25"
      }
    ],
    photo: apartment9,
    mainImage: apartment9,
    images: [apartment9, apartment10, apartment1],
    availability: {
      checkIn: "2024-01-01",
      checkOut: "2024-12-31"
    },
    cancellationPolicy: "Moderate"
  },
  {
    id: 8,
    title: "Historic Brownstone Apartment",
    description: "Step back in time in this beautifully restored brownstone apartment in a historic neighborhood.",
    pricePerNight: 130,
    currency: "USD",
    location: {
      city: "Boston",
      state: "MA",
      country: "USA",
      neighborhood: "Beacon Hill",
      latitude: 42.3601,
      longitude: -71.0589,
      icon: "fa-solid fa-map-marker-alt"
    },
    host: {
      name: "William Thompson",
      bio: "History buff and architecture enthusiast. I take pride in preserving and sharing Boston's rich heritage with guests.",
      profilePicture: "",
      isSuperhost: false,
      responseRate: 92,
      responseTime: "within a few hours"
    },
    propertyType: "Entire apartment",
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    beds: 1,
    amenities: [
      { name: "Wi-Fi", icon: "fa-solid fa-wifi" },
      { name: "Kitchen", icon: "fa-solid fa-utensils" },
      { name: "Heating", icon: "fa-solid fa-fire" },
      { name: "Washer", icon: "fa-solid fa-tshirt" },
      { name: "Dryer", icon: "fa-solid fa-tint" },
      { name: "Essentials", icon: "fa-solid fa-box-open" },
      { name: "Hair dryer", icon: "fa-solid fa-wind" },
      { name: "Iron", icon: "fa-solid fa-shirt" },
      { name: "Laptop-friendly workspace", icon: "fa-solid fa-laptop" },
      { name: "TV", icon: "fa-solid fa-tv" },
      { name: "Cable TV", icon: "fa-solid fa-plug" },
      { name: "Free parking on premises", icon: "fa-solid fa-parking" },
      { name: "Elevator", icon: "fa-solid fa-elevator" },
      { name: "Buzzer/wireless intercom", icon: "fa-solid fa-bell" },
      { name: "Smoke detector", icon: "fa-solid fa-smoking-ban" },
      { name: "Carbon monoxide detector", icon: "fa-solid fa-exclamation-triangle" },
      { name: "First aid kit", icon: "fa-solid fa-medkit" },
      { name: "Fire extinguisher", icon: "fa-solid fa-fire-extinguisher" }
    ],
    houseRules: [
      { name: "No smoking", icon: "fa-solid fa-smoking-ban" },
      { name: "No pets", icon: "fa-solid fa-ban" },
      { name: "No parties or events", icon: "fa-solid fa-glass-cheers" },
      { name: "Check-in after 3:00 PM", icon: "fa-solid fa-clock" },
      { name: "Check-out before 11:00 AM", icon: "fa-solid fa-sign-out-alt" }
    ],
    areaDescription: "In the heart of Beacon Hill, you're surrounded by cobblestone streets, historic sites, and charming cafes. The Freedom Trail starts nearby.",
    reviews: [
      {
        id: 11,
        reviewer: "Rachel G.",
        rating: 4,
        comment: "Charming and full of character. Loved the historic feel!",
        date: "2023-09-05"
      }
    ],
    photo: apartment10,
    mainImage: apartment10,
    images: [apartment10, apartment1, apartment4],
    availability: {
      checkIn: "2024-01-01",
      checkOut: "2024-12-31"
    },
    cancellationPolicy: "Flexible"
  },
  {
    id: 9,
    title: "Mountain Chalet with Hot Tub",
    description: "Relax in this alpine chalet featuring a private hot tub and stunning mountain views.",
    pricePerNight: 160,
    currency: "USD",
    location: {
      city: "Denver",
      state: "CO",
      country: "USA",
      neighborhood: "Rocky Mountains",
      latitude: 39.7392,
      longitude: -104.9903,
      icon: "fa-solid fa-map-marker-alt"
    },
    host: {
      name: "Olivia Davis",
      bio: "Ski instructor and outdoor adventurer. Hosting lets me introduce guests to the best of Colorado's mountain lifestyle.",
      profilePicture: "",
      isSuperhost: true,
      responseRate: 98,
      responseTime: "within an hour"
    },
    propertyType: "Entire chalet",
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    beds: 3,
    amenities: [
      { name: "Wi-Fi", icon: "fa-solid fa-wifi" },
      { name: "Kitchen", icon: "fa-solid fa-utensils" },
      { name: "Heating", icon: "fa-solid fa-fire" },
      { name: "Washer", icon: "fa-solid fa-tshirt" },
      { name: "Dryer", icon: "fa-solid fa-tint" },
      { name: "Essentials", icon: "fa-solid fa-box-open" },
      { name: "Hair dryer", icon: "fa-solid fa-wind" },
      { name: "Iron", icon: "fa-solid fa-shirt" },
      { name: "Laptop-friendly workspace", icon: "fa-solid fa-laptop" },
      { name: "TV", icon: "fa-solid fa-tv" },
      { name: "Cable TV", icon: "fa-solid fa-plug" },
      { name: "Free parking on premises", icon: "fa-solid fa-parking" },
      { name: "Fireplace", icon: "fa-solid fa-fire" },
      { name: "Hot tub", icon: "fa-solid fa-hot-tub" },
      { name: "Patio or balcony", icon: "fa-solid fa-home" },
      { name: "BBQ grill", icon: "fa-solid fa-utensils" },
      { name: "Ski-in/Ski-out access", icon: "fa-solid fa-skiing" },
      { name: "Smoke detector", icon: "fa-solid fa-smoking-ban" },
      { name: "Carbon monoxide detector", icon: "fa-solid fa-exclamation-triangle" },
      { name: "First aid kit", icon: "fa-solid fa-medkit" },
      { name: "Fire extinguisher", icon: "fa-solid fa-fire-extinguisher" }
    ],
    houseRules: [
      { name: "No smoking", icon: "fa-solid fa-smoking-ban" },
      { name: "Pets allowed", icon: "fa-solid fa-paw" },
      { name: "No parties or events", icon: "fa-solid fa-glass-cheers" },
      { name: "Check-in after 4:00 PM", icon: "fa-solid fa-clock" },
      { name: "Check-out before 10:00 AM", icon: "fa-solid fa-sign-out-alt" }
    ],
    areaDescription: "Nestled in the Rockies, with easy access to skiing, hiking, and Denver's vibrant city life just 30 minutes away.",
    reviews: [
      {
        id: 12,
        reviewer: "Kevin M.",
        rating: 5,
        comment: "Perfect mountain getaway. The hot tub was a game-changer!",
        date: "2023-12-01"
      },
      {
        id: 13,
        reviewer: "Laura H.",
        rating: 5,
        comment: "Cozy and well-equipped. Great for a family ski trip.",
        date: "2023-11-20"
      }
    ],
    photo: apartment1,
    mainImage: apartment1,
    images: [apartment1, apartment5, apartment6],
    availability: {
      checkIn: "2024-01-01",
      checkOut: "2024-12-31"
    },
    cancellationPolicy: "Moderate"
  },
  {
    id: 10,
    title: "Urban Loft in Arts District",
    description: "Creative and spacious loft in the heart of the arts district, perfect for artists and creatives.",
    pricePerNight: 110,
    currency: "USD",
    location: {
      city: "Austin",
      state: "TX",
      country: "USA",
      neighborhood: "South Congress",
      latitude: 30.2672,
      longitude: -97.7431,
      icon: "fa-solid fa-map-marker-alt"
    },
    host: {
      name: "Daniel Lee",
      bio: "Musician and artist. I host to connect creatives with Austin's vibrant arts scene and live music culture.",
      profilePicture: "",
      isSuperhost: false,
      responseRate: 88,
      responseTime: "within a few hours"
    },
    propertyType: "Entire loft",
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    beds: 1,
    amenities: [
      { name: "Wi-Fi", icon: "fa-solid fa-wifi" },
      { name: "Kitchen", icon: "fa-solid fa-utensils" },
      { name: "Air conditioning", icon: "fa-solid fa-snowflake" },
      { name: "Heating", icon: "fa-solid fa-fire" },
      { name: "Washer", icon: "fa-solid fa-tshirt" },
      { name: "Dryer", icon: "fa-solid fa-tint" },
      { name: "Essentials", icon: "fa-solid fa-box-open" },
      { name: "Hair dryer", icon: "fa-solid fa-wind" },
      { name: "Iron", icon: "fa-solid fa-shirt" },
      { name: "Laptop-friendly workspace", icon: "fa-solid fa-laptop" },
      { name: "TV", icon: "fa-solid fa-tv" },
      { name: "Cable TV", icon: "fa-solid fa-plug" },
      { name: "Free parking on premises", icon: "fa-solid fa-parking" },
      { name: "Elevator", icon: "fa-solid fa-elevator" },
      { name: "Buzzer/wireless intercom", icon: "fa-solid fa-bell" },
      { name: "Art supplies", icon: "fa-solid fa-palette" },
      { name: "Musical instruments", icon: "fa-solid fa-music" },
      { name: "Smoke detector", icon: "fa-solid fa-smoking-ban" },
      { name: "Carbon monoxide detector", icon: "fa-solid fa-exclamation-triangle" },
      { name: "First aid kit", icon: "fa-solid fa-medkit" },
      { name: "Fire extinguisher", icon: "fa-solid fa-fire-extinguisher" }
    ],
    houseRules: [
      { name: "No smoking", icon: "fa-solid fa-smoking-ban" },
      { name: "Pets allowed", icon: "fa-solid fa-paw" },
      { name: "No parties or events", icon: "fa-solid fa-glass-cheers" },
      { name: "Check-in after 3:00 PM", icon: "fa-solid fa-clock" },
      { name: "Check-out before 11:00 AM", icon: "fa-solid fa-sign-out-alt" }
    ],
    areaDescription: "In Austin's eclectic South Congress district, surrounded by galleries, live music venues, and food trucks. SXSW headquarters is nearby.",
    reviews: [
      {
        id: 14,
        reviewer: "Nina F.",
        rating: 4,
        comment: "Inspiring space with great energy. Perfect for creative work.",
        date: "2023-10-15"
      }
    ],
    photo: apartment4,
    mainImage: apartment4,
    images: [apartment4, apartment7, apartment8],
    availability: {
      checkIn: "2024-01-01",
      checkOut: "2024-12-31"
    },
    cancellationPolicy: "Flexible"
  }
];
