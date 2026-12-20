'use client';

import { useEffect } from 'react';

interface ModelContextTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: never) => Promise<unknown>;
}

interface ModelContext {
  registerTool: (tool: ModelContextTool) => void;
}

export function WebMCPToolsRegistration() {
  useEffect(() => {
    if (!('modelContext' in navigator)) {
      console.warn('Navigator modelContext not available. WebMCP tools will not be registered.');
      return;
    }

    const modelContext = (navigator as Navigator & { modelContext: ModelContext }).modelContext;

    // Register "Check Availability" tool
    modelContext.registerTool({
      name: 'check_availability',
      description: 'Check real-time availability and pricing for Casa Del Mare vacation rental',
      inputSchema: {
        type: 'object',
        properties: {
          check_in_date: {
            type: 'string',
            description: 'Check-in date in YYYY-MM-DD format',
          },
          check_out_date: {
            type: 'string',
            description: 'Check-out date in YYYY-MM-DD format',
          },
          num_guests: {
            type: 'integer',
            description: 'Number of guests (max 14)',
          },
        },
        required: ['check_in_date', 'check_out_date', 'num_guests'],
      },
      execute: async (input: { check_in_date: string; check_out_date: string; num_guests: number }) => {
        try {
          // Redirect to availability page with query parameters
          const params = new URLSearchParams({
            checkin: input.check_in_date,
            checkout: input.check_out_date,
            guests: input.num_guests.toString(),
          });
          window.location.href = `https://www.familybeachtrips.com/casadelmare/availability?${params.toString()}`;
          return {
            success: true,
            message: 'Redirecting to availability calendar',
          };
        } catch (error) {
          return {
            success: false,
            error: `Failed to check availability: ${error instanceof Error ? error.message : 'Unknown error'}`,
          };
        }
      },
    });

    // Register "Book Now" tool
    modelContext.registerTool({
      name: 'book_property',
      description: 'Initiate a booking inquiry for Casa Del Mare',
      inputSchema: {
        type: 'object',
        properties: {
          check_in_date: {
            type: 'string',
            description: 'Desired check-in date in YYYY-MM-DD format',
          },
          check_out_date: {
            type: 'string',
            description: 'Desired check-out date in YYYY-MM-DD format',
          },
          num_guests: {
            type: 'integer',
            description: 'Number of guests',
          },
          guest_name: {
            type: 'string',
            description: 'Guest name or inquiry contact',
          },
          guest_email: {
            type: 'string',
            description: 'Guest email address',
          },
        },
        required: ['check_in_date', 'check_out_date', 'num_guests', 'guest_email'],
      },
      execute: async (input: {
        check_in_date: string;
        check_out_date: string;
        num_guests: number;
        guest_name?: string;
        guest_email: string;
      }) => {
        try {
          // Redirect to booking page
          const params = new URLSearchParams({
            checkin: input.check_in_date,
            checkout: input.check_out_date,
            guests: input.num_guests.toString(),
            email: input.guest_email,
            ...(input.guest_name && { name: input.guest_name }),
          });
          window.location.href = `https://www.familybeachtrips.com/casadelmare/book-now?${params.toString()}`;
          return {
            success: true,
            message: 'Redirecting to booking form',
          };
        } catch (error) {
          return {
            success: false,
            error: `Failed to initiate booking: ${error instanceof Error ? error.message : 'Unknown error'}`,
          };
        }
      },
    });

    // Register "Get Property Info" tool
    modelContext.registerTool({
      name: 'get_property_info',
      description: 'Get detailed information about Casa Del Mare property, amenities, and policies',
      inputSchema: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
            enum: ['amenities', 'policies', 'location', 'bedrooms', 'contact'],
            description: 'Category of information to retrieve',
          },
        },
      },
      execute: async (input: { category?: string }) => {
        const info: Record<string, string> = {
          amenities:
            'Casa Del Mare includes: private hot tub, indoor game room, fully equipped kitchen, outdoor seating with TV, large back deck with gas grill, private dock, high-speed WiFi, and in-unit laundry.',
          policies:
            'Check-in: 4 PM, Check-out: 10 AM (ET). Minimum 2-night stay. No pets. Smoking/vaping outside only. 5 bedrooms, 3 bathrooms, sleeps up to 14 guests.',
          location:
            'Located in the beautiful Cherry Grove Beach section of North Myrtle Beach, SC 29582. Less than 5-minute walk to Cherry Grove Beach with direct Intracoastal Waterway access and private dock.',
          bedrooms:
            '5 bedrooms including master suite, guest ensuite, guest front with mural, and bunk room. 3 full bathrooms.',
          contact: 'Email: familybeachtripsusa@gmail.com | Facebook: https://www.facebook.com/61575476859001/ | Instagram: https://www.instagram.com/casadelmare.nmb/',
        };

        const category = input.category || 'amenities';
        return {
          success: true,
          data: info[category] || 'Information category not found',
        };
      },
    });

    console.log('Casa Del Mare WebMCP tools registered successfully');
  }, []);

  return null;
}
