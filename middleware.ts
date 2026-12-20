import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Add Link header for RFC 8288 compliance (points to llms.txt and Markdown alternate)
  if (request.nextUrl.pathname === '/casadelmare' || request.nextUrl.pathname === '/') {
    response.headers.set(
      'Link',
      `<https://www.familybeachtrips.com/llms.txt>; rel="alternate"; type="text/markdown", <https://www.familybeachtrips.com/casadelmare.md>; rel="alternate"; type="text/markdown"`,
    );
  }

  // Content negotiation: serve Markdown when Accept: text/markdown is requested
  const accept = request.headers.get('accept');
  if (accept?.includes('text/markdown') && request.nextUrl.pathname === '/casadelmare') {
    return new NextResponse(getPropertyMarkdown(), {
      status: 200,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Link': `<https://www.familybeachtrips.com/llms.txt>; rel="alternate"; type="text/markdown"`,
      },
    });
  }

  return response;
}

function getPropertyMarkdown(): string {
  return `# Casa Del Mare

**Casa Del Mare** is a 5-bedroom, 3-bathroom raised beach house in North Myrtle Beach, South Carolina that sleeps up to 14 guests, located less than a 5-minute walk from Cherry Grove Beach with direct Intracoastal Waterway access and a private dock.

## Overview

Casa Del Mare ("House by the Sea") is a family-owned vacation rental on the Intracoastal Waterway in North Myrtle Beach, SC. It combines beach proximity with waterfront living: a private dock, hot tub, game room, and a large back deck with a gas grill and channel views.

## Property Details

- **Address**: Beautiful Cherry Grove Beach section of North Myrtle Beach, SC 29582
- **Bedrooms**: 5 | **Bathrooms**: 3 | **Max Guests**: 14
- **Beach Distance**: Less than 5-minute walk to Cherry Grove Beach
- **Waterfront**: Direct Intracoastal Waterway access with private dock

## Amenities

- Private hot tub
- Indoor game room
- Fully equipped kitchen (ceramic flat-top range, granite counters)
- Outdoor seating area with TV and waterway views
- Large back deck with gas grill
- Private dock for kayaks, paddleboards, and boats
- High-speed WiFi and in-unit laundry

## Booking Information

- **Check-in**: 4:00 p.m. Eastern Time
- **Check-out**: 10:00 a.m. Eastern Time
- **Minimum Stay**: 2 nights
- **Pets**: Not allowed
- **Smoking/Vaping**: Outside only, prohibited indoors
- **Contact**: familybeachtripsusa@gmail.com

## Pages

- [Home](https://www.familybeachtrips.com/casadelmare) - Full property overview, photo gallery, amenities, host story, and local area guide
- [Property Facts & Guest Rules](https://www.familybeachtrips.com/casadelmare/facts) - Policies and guest information
- [Availability](https://www.familybeachtrips.com/casadelmare/availability) - Live calendar
- [Book Now](https://www.familybeachtrips.com/casadelmare/book-now) - Direct booking via OwnerRez

## Nearby Attractions

- Barefoot Landing: Waterfront shopping, dining, and entertainment
- North Beach Pier & Boardwalk: Oceanfront pier for fishing and walking
- The Market Common: Outdoor shopping and dining district
- Huntington Beach State Park: Beaches, nature trails, and wildlife
- Alligator Farm Zoo: Wildlife attraction

## Social Media

- [Facebook](https://www.facebook.com/61575476859001/)
- [Instagram](https://www.instagram.com/casadelmare.nmb/)

---

*Last updated: December 2025 | For current availability and rates, visit [Book Now](https://www.familybeachtrips.com/casadelmare/book-now)*
`;
}

export const config = {
  matcher: ['/', '/casadelmare'],
};
