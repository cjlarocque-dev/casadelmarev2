// Casa Del Mare Property Data - Updated from original site
export const property = {
  name: 'Casa Del Mare',
  tagline: 'A Raised Beach House Getaway on the Intracoastal Waterway',
  description: 'Casa Del Mare is a spacious North Myrtle Beach beach-house retreat, located less than a 5-minute walk from the sands of Cherry Grove Beach. This 5-bedroom, 3-bathroom home sleeps up to 14 guests, making it ideal for large families and groups seeking a relaxed coastal getaway. Designed for connection and comfort, the home includes a game room for indoor entertainment, a private hot tub for post-beach evenings, and expansive outdoor living spaces, including a large back deck with a gas grill and waterfront channel views. An outdoor seating area with a TV lets you enjoy the breeze while staying connected, and every corner of the home is designed to make gathering easy.',
  bedrooms: 5,
  bathrooms: 3,
  maxGuests: 14,
  beachDistance: '< 5 min walk',
  address: 'Cherry Grove Beach section of North Myrtle Beach, SC 29582',
  latitude: 33.8261,
  longitude: -78.6711,
  email: 'familybeachtripsusa@gmail.com',
  
  // OwnerRez Integration
  ownerrez: {
    propertyId: '934d8c678417484ea626901fabf33f9a',
    bookingUrl: 'https://app.ownerrez.com/widgets/7e3b809403d14958a4be387802aabe0f?view=form&propertyKey=934d8c678417484ea626901fabf33f9a',
  },
};

export const amenities = [
  {
    icon: '🛏️',
    title: 'Sleeping',
    description: '5 Bedrooms, 3 Bathrooms. Sleeps 14 guests comfortably.',
  },
  {
    icon: '🎮',
    title: 'Entertainment',
    description: 'Game room for indoor fun and family activities.',
  },
  {
    icon: '🧖',
    title: 'Relaxation',
    description: 'Hot tub for unwinding and soaking under the stars.',
  },
  {
    icon: '🏖️',
    title: 'Beach Access',
    description: 'Less than a 5-minute walk to Cherry Grove Beach in North Myrtle Beach.',
  },
  {
    icon: '🍖',
    title: 'Outdoor Dining',
    description: 'Large back deck with gas grill for memorable meals overlooking the waterfront channel.',
  },
  {
    icon: '📺',
    title: 'Outdoor Living',
    description: 'Outdoor seating area with TV and scenic water views.',
  },
  {
    icon: '🚤',
    title: 'Water Access',
    description: 'Direct access to the Intracoastal Waterway with a private dock for boating and water activities.',
  },
  {
    icon: '✨',
    title: 'Modern Amenities',
    description: 'Fully equipped kitchen, laundry facilities, and high-speed WiFi throughout.',
  },
];

export const hostStory = [
  'Welcome to Casa Del Mare — "House by the Sea." Inspired by our Italian heritage and love for the ocean, our home reflects what matters most to us: family, connection, and time spent together.',
  'We grew up surrounded by shared meals, laughter, and strong family values, and those traditions continue to shape who we are today. Family vacations have always been a special time for us to slow down, reconnect, and enjoy life\'s simple moments.',
  'Casa Del Mare is our way of sharing that experience — a place to relax, unwind, and create lasting memories in North Myrtle Beach.',
  'We self-manage Casa Del Mare to ensure every detail is cared for personally, so the heart of this home comes from our family.',
  'We\'re so glad you\'re here and hope your time at Casa Del Mare is truly special.',
];

export const gallery = [
  // Exterior & Aerial Views
  { url: 'pictures/general/3-general-house-front.jpg', alt: 'Front of house', category: 'Exterior' },
  { url: 'pictures/outdoor/front-deck/1-front-deck.jpg', alt: 'Front porch', category: 'Exterior' },
  { url: 'pictures/aerial/1-aerial.jpg', alt: 'Aerial view of property', category: 'Aerial' },
  { url: 'pictures/aerial/2-aerial.jpg', alt: 'Aerial property overview', category: 'Aerial' },
  { url: 'pictures/aerial/3-aerial.jpg', alt: 'Aerial waterfront view', category: 'Aerial' },
  { url: 'pictures/aerial/4-aerial.jpg', alt: 'Aerial property perspective', category: 'Aerial' },
  
  // Living Spaces
  { url: 'pictures/indoor/living-room/1-living-room.jpg', alt: 'Living room', category: 'Interior' },
  { url: 'pictures/indoor/living-room/2-living-room.jpg', alt: 'Living room view', category: 'Interior' },
  { url: 'pictures/indoor/living-room/3-living-room-beachhouse.jpg', alt: 'Living room seating', category: 'Interior' },
  { url: 'pictures/kitchen/1-kitchen.jpg', alt: 'Kitchen', category: 'Interior' },
  { url: 'pictures/indoor/dining/1-dining.jpg', alt: 'Dining area', category: 'Interior' },
  { url: 'pictures/indoor/dining/2-dining.jpg', alt: 'Dining room table', category: 'Interior' },
  
  // Bedrooms
  { url: 'pictures/bedrooms/master/1-master.jpg', alt: 'Master bedroom', category: 'Bedrooms' },
  { url: 'pictures/bedrooms/master/2-master.jpg', alt: 'Master bedroom detail', category: 'Bedrooms' },
  { url: 'pictures/bedrooms/guest-front/1-guest-front.jpg', alt: 'Guest bedroom', category: 'Bedrooms' },
  { url: 'pictures/bedrooms/guest-front-mural/1-guest-front-mural.jpg', alt: 'Guest bedroom with mural', category: 'Bedrooms' },
  { url: 'pictures/bedrooms/guest-ensuite/1-guest-ensuite.jpg', alt: 'Guest bedroom with ensuite', category: 'Bedrooms' },
  { url: 'pictures/bedrooms/bunkroom/1-bunkroom.jpg', alt: 'Bunk room', category: 'Bedrooms' },
  
  // Game Room & Entertainment
  { url: 'pictures/indoor/game-room/1-game-room.jpg', alt: 'Game room', category: 'Entertainment' },
  { url: 'pictures/indoor/game-room/2-game-room.jpg', alt: 'Game room games', category: 'Entertainment' },
  
  // Outdoor Spaces
  { url: 'pictures/outdoor/deck/1-deck.jpg', alt: 'Main deck', category: 'Outdoor' },
  { url: 'pictures/outdoor/deck/2-deck.jpg', alt: 'Deck overhead view', category: 'Outdoor' },
  { url: 'pictures/outdoor/backyard/1-backyard.jpg', alt: 'Rear view', category: 'Outdoor' },
  { url: 'pictures/outdoor/backyard/2-backyard.jpg', alt: 'Rear exterior view', category: 'Outdoor' },
  { url: 'pictures/outdoor/patio-living/1-patio-living.jpg', alt: 'Rear property view', category: 'Outdoor' },
  { url: 'pictures/outdoor/backyard/3-backyard.jpg', alt: 'Full backyard view', category: 'Outdoor' },
  { url: 'pictures/outdoor/patio-living/2-patio-living-hammock.jpg', alt: 'Hammock relaxation', category: 'Outdoor' },
  
  // Waterfront & Dock
  { url: 'pictures/outdoor/dock/1-dock.jpg', alt: 'Dock with canal view', category: 'Waterfront' },
  { url: 'pictures/outdoor/dock/2-dock.jpg', alt: 'Dock landscape view', category: 'Waterfront' },
  { url: 'pictures/outdoor/beach/3-beach-cherry-grove-point.jpg', alt: 'Cherry Point waterfront', category: 'Waterfront' },
  { url: 'pictures/outdoor/dock/12-dock-creek-view.jpg', alt: 'House and creek view', category: 'Waterfront' },
  { url: 'pictures/outdoor/backyard/3-backyard.jpg', alt: 'Kayaks at dock', category: 'Waterfront' },
  
  // Hot Tub & Amenities
  { url: 'pictures/outdoor/hottub/1-hottub.jpg', alt: 'Hot tub', category: 'Amenities' },
  
  // Sunset & Scenic Views
  { url: 'pictures/outdoor/beach/1-beach-sunset.jpg', alt: 'Sunset view', category: 'Scenic' },
  { url: 'pictures/outdoor/beach/2-beach-pier.jpg', alt: 'Sunset at pier', category: 'Scenic' },
  
  // Additional Features
  { url: 'pictures/kitchen/12-kitchen.jpg', alt: 'Living room and kitchen view', category: 'Interior' },
  { url: 'pictures/general/1-general-sign-casadelmare.jpg', alt: 'Property feature', category: 'Exterior' },
  { url: 'pictures/general/7-general-welcome-book.jpg', alt: 'Property welcome book', category: 'Exterior' },
];

export const restaurants = [
  {
    name: '21 Main Prime Steakhouse',
    description: 'Seafood & dry-aged beef served in a gracious Southern setting within North Beach Plantation resort.',
    url: 'https://21mainatnorthbeach.com/',
  },
  {
    name: 'Hamburger Joe\'s',
    description: 'Down-to-earth outpost serving hamburgers & other classic diner fare with homemade sauces.',
    url: 'https://www.hamburgerjoes.com/',
  },
  {
    name: 'Sea Captain\'s House',
    description: 'Oceanfront dining featuring fresh seafood and coastal cuisine with stunning ocean views.',
    url: 'https://www.seacaptains.com/',
  },
  {
    name: 'Croissants Bisté & Café',
    description: 'French-inspired bistro serving fresh seafood, steaks, and seasonal dishes with European flair.',
    url: 'https://croissants.net/',
  },
  {
    name: 'Local On the Water',
    description: 'Lively venue featuring seafood fare, burgers and cocktails, plus seating with waterway views.',
    url: 'https://localonthewater.com/',
  },
  {
    name: 'Boardwalk Billy\'s NMB',
    description: 'Waterfront restaurant offering live music daily along with ribs, seafood, sushi & Happy Hour.',
    url: 'https://boardwalkbillysnmb.com/',
  },
  {
    name: 'Blue Drum Waterfront',
    description: 'Waterfront restaurant and bar serving fresh seafood and coastal favorites with scenic Intracoastal views.',
    url: 'https://bluedrumwaterfront.com/',
  },
  {
    name: 'Johnny D\'s Waffles',
    description: 'Local favorite for waffles and breakfast fare, serving up a laid-back North Myrtle Beach morning tradition.',
    url: 'https://www.johnnydswaffles.com/',
  },
];

export const beachActivities = [
  {
    name: 'Kayaking & Paddleboarding',
    description: 'Cherry Grove Kayaking offers guided tours and rentals through salt marshes and out to Waties Island with delivery to your location.',
  },
  {
    name: 'Fishing Charters',
    description: 'North Myrtle Beach Fishing Charters offers inshore, nearshore, and deep-sea fishing with experienced local guides and 40+ years of expertise.',
  },
  {
    name: 'Jet Ski Rentals',
    description: 'Action Water Sportz provides half-hour to 2-hour jet ski rentals on the Intracoastal Waterway with well-maintained equipment.',
  },
  {
    name: 'Beach Sports & Recreation',
    description: 'North Beach Pier offers public areas for beach volleyball, horseshoes, and other recreational activities along the sandy shoreline.',
  },
  {
    name: 'Dolphin & Whale Watching Tours',
    description: 'Southern Shores Cruises provides catamaran dolphin tours with island exploration and educational marine experiences for all ages.',
  },
];

export const attractions = [
  {
    name: 'Barefoot Landing',
    description: 'Entertainment complex with shopping, dining, live music venues, and fun attractions on the waterfront.',
  },
  {
    name: 'North Beach Pier & Boardwalk',
    description: 'Scenic oceanfront pier perfect for fishing, walking, and enjoying stunning views of the Atlantic Ocean.',
  },
  {
    name: 'Alligator Farm Zoo',
    description: 'Educational wildlife facility featuring alligators, exotic animals, and interactive experiences for all ages.',
  },
  {
    name: 'The Market Common',
    description: 'Outdoor shopping and dining destination with boutique stores, restaurants, and entertainment venues.',
  },
  {
    name: 'Huntington Beach State Park',
    description: 'Beautiful state park with pristine beaches, nature trails, and picnic areas for outdoor recreation.',
  },
];

export const natureWildlife = [
  {
    name: 'Huntington Beach State Park Trails',
    description: 'Scenic nature trails through pristine coastal ecosystems perfect for bird watching and wildlife observation.',
  },
  {
    name: 'Osprey & Shorebird Watching',
    description: 'Prime locations along the coast for spotting osprey, herons, egrets, and other migratory birds year-round.',
  },
  {
    name: 'Salt Marsh Kayaking Tours',
    description: 'Paddling through pristine salt marshes to observe fiddler crabs, fish, and native wetland vegetation.',
  },
  {
    name: 'North Inlet-Winyah Bay Reserve',
    description: 'Protected estuarine reserve offering opportunities to explore marine habitats and observe diverse wildlife.',
  },
  {
    name: 'Dolphin & Marine Life Sightings',
    description: 'Natural dolphin encounters throughout the intracoastal waterways and ocean, often visible from docks and piers.',
  },
];
