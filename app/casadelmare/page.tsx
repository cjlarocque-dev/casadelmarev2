import { Lato, Playfair_Display } from 'next/font/google';
import Image from 'next/image';

import BedroomsSection from '@/app/components/BedroomsSection';
import { HotDealModalServer } from '@/app/components/HotDealModalServer';
import ImageGallery from '@/app/components/ImageGallery';
import MobileMenu from '@/app/components/MobileMenu';
import { WebMCPToolsRegistration } from '@/app/components/WebMCPToolsRegistration';
import {
  amenities,
  attractions,
  beachActivities,
  hostStory,
  natureWildlife,
  property,
  restaurants,
} from '@/lib/propertyData';

const headlineFont = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const bodyFont = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
});

const supplementalGalleryPaths = [
  '/pictures/aerial/10-aerial.jpg',
  '/pictures/aerial/11-aerial.jpg',
  '/pictures/aerial/12-aerial.jpg',
  '/pictures/aerial/13-aerial.jpg',
  '/pictures/aerial/14-aerial.jpg',
  '/pictures/aerial/15-aerial.jpg',
  '/pictures/aerial/16-aerial.jpg',
  '/pictures/aerial/17-aerial.jpg',
  '/pictures/aerial/18-aerial.jpg',
  '/pictures/aerial/19-aerial.jpg',
  '/pictures/aerial/20-aerial.jpg',
  '/pictures/aerial/21-aerial.jpg',
  '/pictures/aerial/22-aerial-canal.jpg',
  '/pictures/aerial/23-aerial-canal.jpg',
  '/pictures/aerial/25-aerial.jpg',
  '/pictures/aerial/5-aerial.jpg',
  '/pictures/aerial/6-aerial.jpg',
  '/pictures/aerial/7-aerial.jpg',
  '/pictures/aerial/8-aerial.jpg',
  '/pictures/aerial/9-aerial.jpg',
  '/pictures/bedrooms/bunkroom/2-bunkroom.jpg',
  '/pictures/bedrooms/bunkroom/4-bunkroom.jpg',
  '/pictures/bedrooms/bunkroom/5-bunkroom-desk-2.jpg',
  '/pictures/bedrooms/guest-ensuite/2-guest-ensuite.jpg',
  '/pictures/bedrooms/guest-ensuite/3-guest-ensuite.jpg',
  '/pictures/bedrooms/guest-ensuite/4-guest-ensuite.jpg',
  '/pictures/bedrooms/guest-ensuite/5-guest-ensuite.jpg',
  '/pictures/bedrooms/guest-ensuite/7-guest-ensuite.jpg',
  '/pictures/bedrooms/guest-front-mural/2-guest-front-mural.jpg',
  '/pictures/bedrooms/guest-front-mural/3-guest-front-mural.jpg',
  '/pictures/bedrooms/guest-front-mural/4-guest-mural.jpg',
  '/pictures/bedrooms/guest-front/2-guest-front.jpg',
  '/pictures/bedrooms/guest-front/3-guest-front.jpg',
  '/pictures/bedrooms/master/3-master.jpg',
  '/pictures/general/2-general-sign-casadelmare.jpg',
  '/pictures/general/4-general-house-front.jpg',
  '/pictures/general/5-general-house-front-golfcart-1.jpg',
  '/pictures/general/6-general-house-front-golfcart-2.jpg',
  '/pictures/general/8-general-storage.jpg',
  '/pictures/indoor/bathroom-down-shared/1-bathroom-down-shared.jpg',
  '/pictures/indoor/bathroom-down-shared/2-bathroom-shared.jpg',
  '/pictures/indoor/bathroom-down-shared/3-bathroom-shared.jpg',
  '/pictures/indoor/bathroom-down-shared/4-bathroom-shared.jpg',
  '/pictures/indoor/bathroom-up/2-bathroom-up-shelves.jpg',
  '/pictures/indoor/bathroom-up/3-bathroom-up.jpg',
  '/pictures/indoor/game-room/10-game-room.jpg',
  '/pictures/indoor/game-room/11-game-room.jpg',
  '/pictures/indoor/game-room/12-game-room.jpg',
  '/pictures/indoor/game-room/13-game-room.jpg',
  '/pictures/indoor/game-room/3-game-room.jpg',
  '/pictures/indoor/game-room/4-game-room.jpg',
  '/pictures/indoor/game-room/5-game-room.jpg',
  '/pictures/indoor/game-room/6-game-room.jpg',
  '/pictures/indoor/game-room/7-game-room.jpg',
  '/pictures/indoor/game-room/8-game-room.jpg',
  '/pictures/indoor/game-room/9-game-room.jpg',
  '/pictures/indoor/living-room/10-living-room.jpg',
  '/pictures/indoor/living-room/4-living-room.jpg',
  '/pictures/indoor/living-room/5-living-room-thankyou.jpg',
  '/pictures/indoor/living-room/6-living-room.jpg',
  '/pictures/indoor/living-room/7-living-room.jpg',
  '/pictures/indoor/living-room/8-living-room.jpg',
  '/pictures/indoor/living-room/9-living-room-coffee-table.jpg',
  '/pictures/kitchen/10-kitchen-coffee1.jpg',
  '/pictures/kitchen/13-kitchen.jpg',
  '/pictures/kitchen/2-kitchen-cabinets-open.jpg',
  '/pictures/kitchen/3-kitchen.jpg',
  '/pictures/kitchen/4-kitchen.jpg',
  '/pictures/kitchen/5-kitchen-cabinets-open.jpg',
  '/pictures/kitchen/6-kitchen.jpg',
  '/pictures/kitchen/7-kitchen-cabinets-open.jpg',
  '/pictures/kitchen/8-kitchen.jpg',
  '/pictures/kitchen/9-kitchen-cabinets-open.jpg',
  '/pictures/outdoor/backyard/4-backyard.jpg',
  '/pictures/outdoor/deck/3-deck.jpg',
  '/pictures/outdoor/deck/5-deck.jpg',
  '/pictures/outdoor/deck/6-deck.jpg',
  '/pictures/outdoor/dock/10-dock.jpg',
  '/pictures/outdoor/dock/11-dock.jpg',
  '/pictures/outdoor/dock/3-dock.jpg',
  '/pictures/outdoor/dock/4-dock.jpg',
  '/pictures/outdoor/dock/5-dock.jpg',
  '/pictures/outdoor/dock/6-dock.jpg',
  '/pictures/outdoor/dock/7-dock.jpg',
  '/pictures/outdoor/dock/8-dock.jpg',
  '/pictures/outdoor/dock/9-dock.jpg',
  '/pictures/outdoor/front-deck/2-front-deck.jpg',
  '/pictures/outdoor/hottub/2-hottub.jpg',
  '/pictures/outdoor/hottub/3-hottub.jpg',
  '/pictures/outdoor/hottub/4-hottub.jpg',
  '/pictures/outdoor/hottub/5-hottub-night1.jpeg',
  '/pictures/outdoor/hottub/6-hottub-night2.jpeg',
  '/pictures/outdoor/patio-living/10-patio-living.jpg',
  '/pictures/outdoor/patio-living/11-patio-living.jpg',
  '/pictures/outdoor/patio-living/12-patio-living.jpg',
  '/pictures/outdoor/patio-living/13-patio-living.jpg',
  '/pictures/outdoor/patio-living/3-patio-living.jpg',
  '/pictures/outdoor/patio-living/4-patio-living.jpg',
  '/pictures/outdoor/patio-living/6-patio-living.jpg',
  '/pictures/outdoor/patio-living/7-patio-living.jpg',
  '/pictures/outdoor/patio-living/8-patio-living.jpg',
  '/pictures/outdoor/patio-living/9-patio-living.jpg',
];

const supplementalGalleryImages = supplementalGalleryPaths.map((url) => {
  const filename = url.split('/').pop()?.replace(/\.[^.]+$/, '') ?? 'property photo';
  const label = filename.replace(/^\d+-/, '').replaceAll('-', ' ');
  const category = url.split('/')[2] ?? 'Property';

  return {
    url,
    alt: label.charAt(0).toUpperCase() + label.slice(1),
    category: category.charAt(0).toUpperCase() + category.slice(1),
  };
});

const galleryImages = [
  { url: '/pictures/aerial/1-aerial.jpg', alt: 'Aerial view', category: 'Aerial' },
  { url: '/pictures/aerial/2-aerial.jpg', alt: 'Aerial view', category: 'Aerial' },
  { url: '/pictures/aerial/3-aerial.jpg', alt: 'Aerial view', category: 'Aerial' },
  { url: '/pictures/aerial/4-aerial.jpg', alt: 'Aerial view', category: 'Aerial' },
  { url: '/pictures/outdoor/beach/1-beach-sunset.jpg', alt: 'Sunset at the beach', category: 'Sunset' },
  { url: '/pictures/outdoor/beach/2-beach-pier.jpg', alt: 'Cherry Grove Beach pier', category: 'Sunset' },
  { url: '/pictures/outdoor/beach/3-beach-cherry-grove-point.jpg', alt: 'Cherry Grove Point view', category: 'View' },
  { url: '/pictures/general/3-general-house-front.jpg', alt: 'Front exterior', category: 'Exterior' },
  { url: '/pictures/outdoor/front-deck/1-front-deck.jpg', alt: 'Front porch', category: 'Exterior' },
  { url: '/pictures/outdoor/backyard/1-backyard.jpg', alt: 'Backyard and waterway', category: 'Exterior' },
  { url: '/pictures/outdoor/backyard/2-backyard.jpg', alt: 'Backyard view', category: 'Exterior' },
  { url: '/pictures/outdoor/patio-living/1-patio-living.jpg', alt: 'Waterfront patio', category: 'View' },
  { url: '/pictures/outdoor/dock/12-dock-creek-view.jpg', alt: 'Creek view from the dock', category: 'View' },
  { url: '/pictures/general/1-general-sign-casadelmare.jpg', alt: 'Casa Del Mare sign', category: 'Property' },
  { url: '/pictures/bedrooms/master/1-master.jpg', alt: 'Master bedroom', category: 'Property' },
  ...supplementalGalleryImages,
];

const faqItems = [
  {
    question: 'How far is Casa Del Mare from Cherry Grove Beach?',
    answer:
      'Casa Del Mare is less than a 5-minute walk from Cherry Grove Beach in North Myrtle Beach.',
  },
  {
    question: 'How many guests can stay at Casa Del Mare?',
    answer: 'The home sleeps up to 14 guests with 5 bedrooms and 3 bathrooms.',
  },
  {
    question: 'Does Casa Del Mare have a hot tub?',
    answer: 'Yes. Casa Del Mare includes a private hot tub for guest use.',
  },
  {
    question: 'Can I book Casa Del Mare directly?',
    answer: 'Yes. You can book direct through the secure Book Now page and OwnerRez booking form.',
  },
  {
    question: 'Does the property have water access?',
    answer: 'Yes. Casa Del Mare has direct Intracoastal Waterway access with a private dock.',
  },
  {
    question: 'Where is Casa Del Mare located?',
    answer: 'Casa Del Mare is located at 325 52nd Ave North, North Myrtle Beach, SC 29582.',
  },
];

const amenitySymbols: Record<string, string> = {
  Sleeping: '◇',
  Entertainment: '✦',
  Relaxation: '◐',
  'Beach Access': '≈',
  'Outdoor Dining': '▴',
  'Outdoor Living': '◻',
  'Water Access': '◌',
  'Modern Amenities': '✳',
};

const featureSections = {
  kitchen: {
    title: 'The Kitchen',
    description:
      'The kitchen is fully equipped for real family meals, not just quick snacks. You get a ceramic flat-top range, full-size refrigerator, granite counters, and easy flow into dining and living areas so everyone can gather while meals are being prepared.',
    rooms: [
      {
        icon: '✦',
        title: 'Ceramic Flat Top Electric Range',
        description: 'Cook breakfast, lunch, and dinner with plenty of burner space.',
      },
      {
        icon: '▴',
        title: 'Granite Countertops',
        description: 'Durable prep space for group meals and serving platters.',
      },
      {
        icon: '◇',
        title: 'Full-Size Refrigerator',
        description: 'Store groceries and drinks for your entire beach week.',
      },
      {
        icon: '✳',
        title: 'Easy Cleanup Setup',
        description: 'Dishwasher and open layout make cleanup quick after meals.',
      },
    ],
    imagePaths: [
      '/pictures/kitchen/1-kitchen.jpg',
      '/pictures/indoor/dining/1-dining.jpg',
      '/pictures/indoor/dining/2-dining.jpg',
      '/pictures/kitchen/12-kitchen.jpg',
      '/pictures/kitchen/11-kitchen-coffee2.jpg',
      '/pictures/kitchen/8-kitchen.jpg',
      '/pictures/kitchen/13-kitchen.jpg',
    ],
    imageAlts: [
      'Fully equipped kitchen at Casa Del Mare with granite counters',
      'Indoor dining space connected to the kitchen',
      'Dining table setup for family meals',
      'Open kitchen and living layout view',
      'Coffee station in the Casa Del Mare kitchen',
      'Kitchen view',
      'Kitchen view',
    ],
    bgColor: 'from-[#fbf5ed] to-[#f4f9fb]',
    accentColor: 'text-[#6b7f91]',
  },
  bedrooms: {
    title: 'Bed & Bath',
    description:
      'Casa Del Mare sleeps up to 14 guests across five comfortable bedrooms and three full bathrooms. The bedroom mix works well for families and multi-family groups, with a king suite, multiple queen rooms, and a bunk room for kids.',
    rooms: [
      { icon: '◇', title: 'Master Bedroom (King)', description: 'Spacious primary suite with king bed and privacy.' },
      {
        icon: '◇',
        title: 'Guest Bedroom 1 (Queen)',
        description: 'Comfortable queen room with nearby full bath access.',
      },
      {
        icon: '◇',
        title: 'Guest Bedroom 2 (Queen)',
        description: 'Quiet queen bedroom with easy access to shared bath.',
      },
      {
        icon: '◇',
        title: 'Guest Bedroom 3 (Queen)',
        description: 'Additional queen room ideal for larger groups.',
      },
      { icon: '◇', title: 'Bunkroom', description: 'Full-size bunks that are perfect for kids and teens.' },
      { icon: '◐', title: 'Full Bathrooms', description: 'Three full bathrooms to keep morning routines easy.' },
    ],
    imagePaths: [
      '/pictures/bedrooms/master/1-master.jpg',
      '/pictures/bedrooms/guest-front/1-guest-front.jpg',
      '/pictures/bedrooms/guest-front-mural/1-guest-front-mural.jpg',
      '/pictures/bedrooms/guest-ensuite/1-guest-ensuite.jpg',
      '/pictures/bedrooms/bunkroom/1-bunkroom.jpg',
      '/pictures/indoor/bathroom-down-shared/3-bathroom-shared.jpg',
      '/pictures/indoor/bathroom-up/4-bathroom-up-shower.jpg',
      '/pictures/bedrooms/guest-ensuite/6-guest-ensuite.jpg',
      '/pictures/indoor/bathroom-up/1-bathroom-up.jpg',
    ],
    imageAlts: [
      'Master bedroom with king bed',
      'Guest bedroom one with queen bed',
      'Guest bedroom two with queen bed',
      'Guest bedroom three with queen bed',
      'Bunkroom with full-size bunks',
      'Shared downstairs bathroom',
      'Upstairs bathroom shower',
      'Guest bedroom ensuite',
      'Upstairs bathroom',
    ],
    bgColor: 'from-white to-[#f8f1ea]',
    accentColor: 'text-[#b46e53]',
  },
  outdoor: {
    title: 'Outdoor Living',
    description:
      'Outdoor living is one of the best parts of this home. Start your day with sunrise light, enjoy marsh sunsets in the evening, and spend time on the deck, dock, and backyard between beach trips.',
    rooms: [
      { icon: '≈', title: 'Sunrise & Sunset Views', description: 'Catch bright morning skies and colorful marsh sunsets.' },
      { icon: '▴', title: 'Expansive Deck', description: 'Outdoor seating area with water and neighborhood views.' },
      { icon: '◌', title: 'Private Dock Access', description: 'Direct water access for kayaking and boating activities.' },
      { icon: '◐', title: 'Hot Tub', description: 'Relax in the hot tub after a day at the beach.' },
      { icon: '◻', title: 'Backyard', description: 'Landscaped yard with space to unwind and hang out.' },
      { icon: '✳', title: 'Water Activities', description: 'Great setup for kayaking, paddleboarding, and fishing.' },
    ],
    imagePaths: [
      '/pictures/aerial/24-aerial-sunset.jpg',
      '/pictures/outdoor/deck/1-deck.jpg',
      '/pictures/outdoor/deck/2-deck.jpg',
      '/pictures/outdoor/patio-living/5-patio-living.jpg',
      '/pictures/outdoor/deck/4-deck.jpg',
      '/pictures/outdoor/dock/1-dock.jpg',
      '/pictures/outdoor/dock/2-dock.jpg',
      '/pictures/outdoor/hottub/1-hottub.jpg',
      '/pictures/outdoor/backyard/2-backyard.jpg',
    ],
    imageAlts: [
      'Sunrise view near Casa Del Mare',
      'Main deck seating area',
      'Overhead view of the outdoor deck',
      'Patio living area',
      'Additional deck view',
      'Private dock on the waterway',
      'Dock and canal access for kayaks',
      'Private hot tub at Casa Del Mare',
      'Backyard hammock area',
    ],
    bgColor: 'from-[#f4f9fb] to-[#edf4ee]',
    accentColor: 'text-[#6b7f91]',
  },
  indoor: {
    title: 'Living & Recreation',
    description:
      'Inside, the home gives your group plenty of places to gather and spread out. The living room, dining area, and game room support everything from family dinners to movie nights and rainy-day fun.',
    rooms: [
      { icon: '◻', title: 'Living Room', description: 'Comfortable seating and TV space for group downtime.' },
      { icon: '▴', title: 'Dining Room', description: 'Indoor dining setup for shared meals and planning the day.' },
      { icon: '✦', title: 'Game Room', description: 'Kid-friendly and adult-friendly games for all-ages fun.' },
      { icon: '✳', title: 'TV & Entertainment', description: 'Entertainment options throughout the home.' },
      { icon: '◐', title: 'Open Floor Plan', description: 'Flowing layout that keeps everyone connected indoors.' },
      { icon: '◇', title: 'Modern Amenities', description: 'Home-style convenience with upgraded finishes.' },
    ],
    imagePaths: [
      '/pictures/indoor/living-room/1-living-room.jpg',
      '/pictures/indoor/dining/1-dining.jpg',
      '/pictures/indoor/game-room/1-game-room.jpg',
      '/pictures/indoor/game-room/2-game-room.jpg',
      '/pictures/indoor/living-room/2-living-room.jpg',
      '/pictures/indoor/living-room/3-living-room-beachhouse.jpg',
      '/pictures/indoor/dining/2-dining.jpg',
    ],
    imageAlts: [
      'Main indoor living room with seating',
      'Indoor dining area at Casa Del Mare',
      'Game room entertainment space',
      'Game room games and activities',
      'Alternate view of living room seating',
      'Living room detail view',
      'Dining table detail setup',
    ],
    bgColor: 'from-[#fcf7f1] to-white',
    accentColor: 'text-[#b46e53]',
  },
};

const desktopNavLinks = [
  { href: '#about', label: 'About' },
  { href: '#amenities', label: 'Amenities' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#host-story', label: 'Host Story' },
  { href: '#explore-area', label: 'Explore' },
  { href: '/casadelmare/facts', label: 'Property Facts' },
  { href: '/casadelmare/book-now', label: 'Book Now' },
];

export default function Home() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.familybeachtrips.com').replace(
    /\/$/,
    '',
  );
  const vacationRentalSchema = {
    '@context': 'https://schema.org',
    '@type': 'VacationRental',
    name: property.name,
    description: property.description,
    url: `${siteUrl}/casadelmare`,
    email: property.email,
    image: [
      `${siteUrl}/pictures/outdoor/dock/1-dock.jpg`,
      `${siteUrl}/pictures/outdoor/beach/1-beach-sunset.jpg`,
      `${siteUrl}/pictures/indoor/living-room/1-living-room.jpg`,
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '325 52nd Ave North',
      addressLocality: 'North Myrtle Beach',
      addressRegion: 'SC',
      postalCode: '29582',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: property.latitude,
      longitude: property.longitude,
    },
    areaServed: {
      '@type': 'City',
      name: 'North Myrtle Beach',
    },
    numberOfRooms: property.bedrooms,
    occupancy: {
      '@type': 'QuantitativeValue',
      maxValue: property.maxGuests,
    },
    amenityFeature: amenities.map((amenity) => ({
      '@type': 'LocationFeatureSpecification',
      name: amenity.title,
      value: true,
    })),
    containsPlace: [
      { '@type': 'Place', name: 'Cherry Grove Beach Access' },
      { '@type': 'Place', name: 'Intracoastal Waterway Dock' },
    ],
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Casa Del Mare Vacation Rental',
    description: 'Family-owned vacation rental with 5 bedrooms, 3 bathrooms, waterfront access and beach proximity in North Myrtle Beach',
    url: `${siteUrl}/casadelmare`,
    email: property.email,
    logo: `${siteUrl}/casadelmare-logo.png`,
    image: `${siteUrl}/pictures/general/4-general-house-front.jpg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '325 52nd Ave North',
      addressLocality: 'North Myrtle Beach',
      addressRegion: 'SC',
      postalCode: '29582',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: property.latitude,
      longitude: property.longitude,
    },
    sameAs: [
      'https://www.facebook.com/61575476859001/',
      'https://www.instagram.com/casadelmare.nmb/',
    ],
    foundingDate: '2025-12-01',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      email: property.email,
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'North Myrtle Beach',
      },
      {
        '@type': 'State',
        name: 'South Carolina',
      },
    ],
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Casa Del Mare',
        item: `${siteUrl}/casadelmare`,
      },
    ],
  };

  return (
    <div className={`${bodyFont.className} min-h-screen bg-[#f7f4ef] text-slate-800`}>
      <HotDealModalServer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vacationRentalSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <WebMCPToolsRegistration />

      <header className="sticky top-0 z-[120] border-b border-[#d7dfe6]/60 bg-[#f7f4ef]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/casadelmare" className={`${headlineFont.className} text-3xl text-[#395066]`}>
            Casa Del Mare
          </a>

          <ul className="hidden items-center gap-6 text-sm uppercase tracking-[0.18em] text-slate-600 md:flex">
            {desktopNavLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition hover:text-[#395066]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="/casadelmare/availability"
              className="rounded-full border border-[#cfd7df] px-4 py-2 text-xs uppercase tracking-[0.18em] text-slate-600 transition hover:border-[#395066] hover:text-[#395066]"
            >
              Check Dates
            </a>
            <a
              href="/casadelmare/book-now"
              className="rounded-full bg-[#b46e53] px-4 py-2 text-xs uppercase tracking-[0.18em] text-white transition hover:bg-[#9e5f47]"
            >
              Book Now
            </a>
          </div>

          <MobileMenu
            links={desktopNavLinks}
            buttonClassName="text-[#395066] hover:text-[#b46e53]"
            panelClassName={`${bodyFont.className} bg-[#395066] text-white`}
            linkClassName={`${bodyFont.className} text-sm uppercase tracking-[0.18em]`}
          />
        </nav>
      </header>

      <section className="relative overflow-hidden">
        <div className="relative min-h-[92vh]">
          <Image
            src="/pictures/outdoor/dock/1-dock.jpg"
            alt="Casa Del Mare private dock and waterway view"
            fill
            priority
            sizes="100vw"
            quality={75}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#233240]/75 via-[#233240]/35 to-[#b46e53]/30" />
          <div className="relative mx-auto grid min-h-[92vh] max-w-7xl items-end gap-8 px-6 pb-20 pt-28 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-3xl text-white">
              <p className="text-sm uppercase tracking-[0.38em] text-[#eedccd]">
                North Myrtle Beach · Waterfront Vacation Rental
              </p>
              <h1 className={`${headlineFont.className} mt-6 text-6xl leading-[0.95] md:text-8xl`}>
                {property.name}
              </h1>
              <p className="mt-7 max-w-2xl text-2xl leading-relaxed text-white/90">
                {property.tagline}
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="/casadelmare/book-now"
                  className="rounded-full bg-[#f7f4ef] px-7 py-3 text-sm uppercase tracking-[0.22em] text-[#395066] transition hover:bg-white"
                >
                  Book Now
                </a>
                <a
                  href="#about"
                  className="rounded-full border border-white/70 px-7 py-3 text-sm uppercase tracking-[0.22em] text-white transition hover:bg-white/10"
                >
                  Explore
                </a>
              </div>
              <p className="mt-6 text-base leading-7 text-white/85 md:text-lg">
                <a
                  href="/casadelmare/availability"
                  className="underline decoration-[#eedccd] underline-offset-4 transition hover:text-[#eedccd]"
                >
                  Check vacation rental availability in North Myrtle Beach
                </a>{' '}
                or{' '}
                <a
                  href="/casadelmare/book-now"
                  className="underline decoration-[#eedccd] underline-offset-4 transition hover:text-[#eedccd]"
                >
                  book direct with Casa Del Mare
                </a>
                .
              </p>
            </div>

            <div className="rounded-[2rem] bg-white/14 p-7 text-white backdrop-blur-md md:p-8">
              <p className={`${headlineFont.className} text-3xl`}>At-a-glance</p>
              <p className="mt-4 text-sm leading-7 text-white/84">{property.description}</p>
              <div className="mt-7 grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  { label: 'Bedrooms', value: property.bedrooms },
                  { label: 'Max Guests', value: property.maxGuests },
                  { label: 'to Beach', value: property.beachDistance },
                ].map((stat) => (
                  <div key={stat.label} className="border-l-2 border-[#eedccd] pl-4">
                    <p className={`${headlineFont.className} text-3xl`}>{stat.value}</p>
                    <p className="mt-1 text-sm uppercase tracking-[0.18em] text-white/78">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="px-6 py-28 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[2.25rem] bg-[#eef3f6] p-8 md:p-12">
            <p className="text-sm uppercase tracking-[0.3em] text-[#6b7f91]">About</p>
            <h2
              className={`${headlineFont.className} mt-5 text-5xl leading-tight text-[#395066] md:text-6xl`}
            >
              About Casa Del Mare
            </h2>
          </div>

          <div className="grid gap-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-[0_20px_50px_rgba(57,80,102,0.08)]">
              <p className="text-lg leading-8 text-slate-700">{property.description}</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-[2rem] bg-[#fbefe3] p-7">
                <h3 className={`${headlineFont.className} text-3xl text-[#b46e53]`}>
                  {property.tagline}
                </h3>
              </div>
              <div className="rounded-[2rem] bg-[#eef3f6] p-7">
                <p className="text-sm uppercase tracking-[0.18em] text-[#6b7f91]">Guest Planning</p>
                <a
                  href="/casadelmare/facts"
                  className="mt-4 inline-block text-lg leading-8 text-[#395066] underline underline-offset-4"
                >
                  Review sleeping arrangements, parking, beach access, and guest rules
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Bedrooms', value: property.bedrooms },
                { label: 'Max Guests', value: property.maxGuests },
                { label: 'to Beach', value: property.beachDistance },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[1.6rem] bg-white p-6 text-center shadow-[0_14px_35px_rgba(57,80,102,0.06)]"
                >
                  <h3 className={`${headlineFont.className} text-4xl text-[#395066]`}>
                    {stat.value}
                  </h3>
                  <p className="mt-2 text-sm uppercase tracking-[0.18em] text-slate-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="amenities" className="px-6 pb-28 md:pb-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-[#b46e53]">Amenities</p>
            <h2 className={`${headlineFont.className} mt-4 text-5xl text-[#395066] md:text-6xl`}>
              Premium Amenities
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Everything for your perfect beach escape.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {amenities.map((amenity, index) => (
              <article
                key={amenity.title}
                className={`rounded-[1.8rem] p-7 shadow-[0_18px_45px_rgba(57,80,102,0.07)] ${
                  index % 2 === 0 ? 'bg-white' : 'bg-[#eef3f6]'
                }`}
              >
                <div className="text-2xl text-[#b46e53]">{amenitySymbols[amenity.title] ?? '✳'}</div>
                <h3 className={`${headlineFont.className} mt-6 text-3xl text-[#395066]`}>
                  {amenity.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{amenity.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="bg-white px-6 py-28 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#6b7f91]">Gallery</p>
              <h2 className={`${headlineFont.className} mt-4 text-5xl text-[#395066] md:text-6xl`}>
                Photo Gallery
              </h2>
            </div>
            <div className="rounded-[2rem] bg-[#fbefe3] p-7 text-base leading-8 text-slate-600">
              Experience the beauty of Casa Del Mare.
            </div>
          </div>

          <ImageGallery images={galleryImages} />

          <div className="mt-8 text-center">
            <a
              href="/casadelmare/book-now"
              className="inline-flex rounded-full bg-[#b46e53] px-7 py-3 text-sm uppercase tracking-[0.22em] text-white transition hover:bg-[#9e5f47]"
            >
              Book Your Stay
            </a>
          </div>
        </div>
      </section>

      <BedroomsSection
        sectionId="kitchen"
        title={featureSections.kitchen.title}
        description={featureSections.kitchen.description}
        rooms={featureSections.kitchen.rooms}
        imagePaths={featureSections.kitchen.imagePaths}
        imageAlts={featureSections.kitchen.imageAlts}
        bgColor={featureSections.kitchen.bgColor}
        accentColor={featureSections.kitchen.accentColor}
        headlineClassName={headlineFont.className}
        bodyClassName={bodyFont.className}
      />

      <BedroomsSection
        sectionId="bedrooms-and-bathrooms"
        title={featureSections.bedrooms.title}
        description={featureSections.bedrooms.description}
        rooms={featureSections.bedrooms.rooms}
        imagePaths={featureSections.bedrooms.imagePaths}
        imageAlts={featureSections.bedrooms.imageAlts}
        bgColor={featureSections.bedrooms.bgColor}
        accentColor={featureSections.bedrooms.accentColor}
        headlineClassName={headlineFont.className}
        bodyClassName={bodyFont.className}
      />

      <BedroomsSection
        sectionId="outdoor-living"
        title={featureSections.outdoor.title}
        description={featureSections.outdoor.description}
        rooms={featureSections.outdoor.rooms}
        imagePaths={featureSections.outdoor.imagePaths}
        imageAlts={featureSections.outdoor.imageAlts}
        bgColor={featureSections.outdoor.bgColor}
        accentColor={featureSections.outdoor.accentColor}
        headlineClassName={headlineFont.className}
        bodyClassName={bodyFont.className}
      />

      <BedroomsSection
        sectionId="indoor-living"
        title={featureSections.indoor.title}
        description={featureSections.indoor.description}
        rooms={featureSections.indoor.rooms}
        imagePaths={featureSections.indoor.imagePaths}
        imageAlts={featureSections.indoor.imageAlts}
        bgColor={featureSections.indoor.bgColor}
        accentColor={featureSections.indoor.accentColor}
        headlineClassName={headlineFont.className}
        bodyClassName={bodyFont.className}
      />

      <section id="host-story" className="px-6 py-28 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#b46e53]">Host Story</p>
            <h2 className={`${headlineFont.className} mt-4 text-5xl text-[#395066] md:text-6xl`}>
              Meet Your Hosts
            </h2>
          </div>

          <div className="grid gap-5 rounded-[2.25rem] bg-white p-8 shadow-[0_20px_50px_rgba(57,80,102,0.08)] md:p-10">
            {hostStory.map((paragraph) => (
              <p key={paragraph} className="text-base leading-8 text-slate-600">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section id="explore-area" className="bg-[#eef3f6] px-6 py-28 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-[#6b7f91]">Explore the Area</p>
            <h2 className={`${headlineFont.className} mt-4 text-5xl text-[#395066] md:text-6xl`}>
              Discover nearby attractions, dining, and activities
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {[
              { title: 'Restaurants & Dining', items: restaurants, tone: 'bg-white' },
              { title: 'Beach Activities', items: beachActivities, tone: 'bg-[#fbefe3]' },
              { title: 'Attractions', items: attractions, tone: 'bg-[#fbefe3]' },
              { title: 'Nature & Wildlife', items: natureWildlife, tone: 'bg-white' },
            ].map((group) => (
              <article
                key={group.title}
                className={`rounded-[2rem] p-8 shadow-[0_18px_45px_rgba(57,80,102,0.06)] ${group.tone}`}
              >
                <h3 className={`${headlineFont.className} text-3xl text-[#395066]`}>
                  {group.title}
                </h3>
                <div className="mt-7 grid gap-5">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-[1.4rem] border border-white/60 bg-white/70 p-5"
                    >
                      <h4 className={`${headlineFont.className} text-xl text-[#395066]`}>
                        {item.name}
                      </h4>
                      <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faqs" className="bg-white px-6 py-28 md:py-32">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-[#b46e53]">FAQs</p>
            <h2 className={`${headlineFont.className} mt-4 text-5xl text-[#395066] md:text-6xl`}>
              Vacation Rental FAQs
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Answers to common questions about staying at Casa Del Mare in North Myrtle Beach.
            </p>
          </div>

          <div className="mt-12 space-y-5">
            {faqItems.map((faq) => (
              <article
                key={faq.question}
                className="rounded-[1.9rem] bg-[#f7f4ef] px-7 py-6 shadow-[0_14px_35px_rgba(57,80,102,0.05)]"
              >
                <h3 className={`${headlineFont.className} text-2xl text-[#395066]`}>
                  {faq.question}
                </h3>
                <p className="mt-3 text-base leading-8 text-slate-600">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="booking" className="relative overflow-hidden bg-[#395066] px-6 py-28 md:py-32">
        <div className="absolute inset-0 opacity-15">
          <Image
            src="/pictures/outdoor/beach/2-beach-pier.jpg"
            alt="Sunset near Casa Del Mare"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-4xl text-center text-white">
          <h2 className={`${headlineFont.className} mt-4 text-5xl md:text-7xl`}>Ready to Visit?</h2>
          <p className="mt-6 text-2xl leading-relaxed text-white/90">
            Experience paradise at Casa Del Mare. Send us a booking inquiry today!
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="/casadelmare/book-now"
              className="rounded-full bg-[#f7f4ef] px-7 py-3 text-sm uppercase tracking-[0.22em] text-[#395066] transition hover:bg-white"
            >
              Book Now
            </a>
          </div>
        </div>
      </section>

      <footer id="contact" className="border-t border-[#d7dfe6] bg-[#f7f4ef] px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-4">
          <div>
            <h3 className={`${headlineFont.className} text-3xl text-[#395066]`}>Casa Del Mare</h3>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">
              Your perfect beach getaway in North Myrtle Beach, South Carolina.
            </p>
          </div>

          <div>
            <h4
              className={`${headlineFont.className} text-sm uppercase tracking-[0.22em] text-[#b46e53]`}
            >
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <a href="#about" className="transition hover:text-[#395066]">
                  About
                </a>
              </li>
              <li>
                <a href="#amenities" className="transition hover:text-[#395066]">
                  Amenities
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition hover:text-[#395066]">
                  Gallery
                </a>
              </li>
              <li>
                <a href="/casadelmare/facts" className="transition hover:text-[#395066]">
                  Property Facts &amp; Guest Rules
                </a>
              </li>
              <li>
                <a href="/casadelmare/availability" className="transition hover:text-[#395066]">
                  Check Availability
                </a>
              </li>
              <li>
                <a href="/casadelmare/book-now" className="transition hover:text-[#395066]">
                  Book Direct
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4
              className={`${headlineFont.className} text-sm uppercase tracking-[0.22em] text-[#b46e53]`}
            >
              Legal
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <a href="https://www.ownerrez.com" target="_blank" rel="noreferrer" className="transition hover:text-[#395066]">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-[#395066]">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4
              className={`${headlineFont.className} text-sm uppercase tracking-[0.22em] text-[#b46e53]`}
            >
              Contact
            </h4>
            <p className="mt-4 text-sm leading-7 text-slate-600">{property.address}</p>
            <a
              href={`mailto:${property.email}`}
              className="text-sm leading-7 text-slate-600 transition hover:text-[#395066]"
            >
              {property.email}
            </a>
            <p className="mt-4 text-sm leading-7 text-slate-600">Connect with us on social media</p>
            <div className="mt-2 flex gap-3">
              <a
                href="https://www.facebook.com/61575476859001/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook (opens in a new tab)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d7dfe6] text-slate-600 transition hover:bg-[#395066] hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047v-2.66c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971h-1.513c-1.49 0-1.956.931-1.956 1.887v2.263h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/casadelmare.nmb/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram (opens in a new tab)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d7dfe6] text-slate-600 transition hover:bg-[#395066] hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-[#d7dfe6] pt-8 text-center text-sm text-slate-500">
          <p>&copy; 2026 JCL Family Property Management, LLC. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
