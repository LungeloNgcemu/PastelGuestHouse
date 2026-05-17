import type { ImageMetadata } from 'astro';
import roomDouble from '~/assets/images/room-double.jpg';
import veranda from '~/assets/images/veranda.jpg';
import lounge from '~/assets/images/lounge.jpg';
import viewCBD from '~/assets/images/view-cbd.jpg';
import facade from '~/assets/images/facade.jpg';

export interface Room {
  slug: string;
  name: string;
  sleeps: number;
  fromPrice: number;        // ZAR per night, used as "from R…"
  currency: 'ZAR';
  /** One-line positioning. */
  blurb: string;
  /** A few sentences for the room page. */
  description: string[];
  /** Top-of-card summary spec — short, glanceable. */
  spec: string[];
  /** Guest types this room is ideal for. */
  bestFor: string[];
  /** Full feature list shown in "In the room". */
  features: string[];
  image: ImageMetadata;
  imageAlt: string;
  /** 3 detail thumbnails shown below the main image. */
  gallery: Array<{ src: ImageMetadata; alt: string }>;
}

export const rooms: Room[] = [
  {
    slug: 'double-room',
    name: 'Double Room',
    sleeps: 2,
    fromPrice: 400,
    currency: 'ZAR',
    blurb: 'A wide double with high ceilings, period detail and bay views.',
    description: [
      'The bigger of the two — high pressed-tin ceilings, original mouldings and a window that catches the morning light off the bay.',
      'A queen-sized bed, fresh linen and a private en-suite. Calm enough to write in, warm enough to settle into for a week.',
    ],
    spec: ['Sleeps 2', '1 double bed', 'En-suite', 'Bay view', 'Heritage detail'],
    bestFor: ['Couples', 'Longer stays', 'Heritage lovers'],
    features: [
      'Sleeps 2',
      'Private en-suite',
      'Bay & CBD view',
      'Pressed-tin ceiling',
      'Free Wi-Fi',
      'Secure parking',
    ],
    image: roomDouble,
    imageAlt: 'Double room with period detail and soft morning light.',
    gallery: [
      { src: veranda, alt: 'The wrap-around veranda outside the room.' },
      { src: viewCBD, alt: 'View toward the Durban CBD from the Berea ridge.' },
      { src: lounge, alt: 'Shared lounge with original colonial features.' },
    ],
  },
  {
    slug: 'single-room',
    name: 'Single Room',
    sleeps: 1,
    fromPrice: 300,
    currency: 'ZAR',
    blurb: 'A quiet single — restful, well-priced, with the same view of the bay.',
    description: [
      'Smaller, simpler, kept for guests travelling alone. The same heritage bones — mouldings, sash window, soft pastel walls — at a price that respects a longer stay.',
      'Single bed, fresh linen, shared use of the lounge and veranda. The view is the same as every other window in the house.',
    ],
    spec: ['Sleeps 1', '1 single bed', 'Shared bath', 'Bay view', 'Heritage detail'],
    bestFor: ['Solo travellers', 'Working stays', 'Weekly bookings'],
    features: [
      'Sleeps 1',
      'Shared bathroom',
      'Bay & CBD view',
      'Sash window',
      'Free Wi-Fi',
      'Secure parking',
    ],
    image: veranda,
    imageAlt: 'Veranda detail with cane chair and soft afternoon light.',
    gallery: [
      { src: lounge, alt: 'The shared lounge in the late afternoon.' },
      { src: facade, alt: 'The 1903 colonial facade from the garden side.' },
      { src: viewCBD, alt: 'Glimpse of the city and beachfront beyond.' },
    ],
  },
];

export const formatZAR = (amount: number): string =>
  `R${amount.toLocaleString('en-ZA')}`;
