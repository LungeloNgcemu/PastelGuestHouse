import type { ImageMetadata } from 'astro';
import viewCBD from '~/assets/images/view-cbd.jpg';
import veranda from '~/assets/images/veranda.jpg';
import lounge from '~/assets/images/lounge.jpg';

export interface DayMoment {
  period: 'Morning' | 'Afternoon' | 'Evening';
  /** Hour & minute (24h). Used only for the meridiem split. */
  time: string;
  meridiem: 'AM' | 'PM';
  title: string;
  body: string;
  image: ImageMetadata;
  imageAlt: string;
  imageCaption: string;
}

export const day: DayMoment[] = [
  {
    period: 'Morning',
    time: '06:30',
    meridiem: 'AM',
    title: 'Light over the bay.',
    body: 'The Berea ridge catches first light early. Coffee on the veranda, the city still soft, the harbour glinting somewhere beyond the trees. Berea wakes slowly — and you can too.',
    image: viewCBD,
    imageAlt: 'Soft morning light over the city and bay from the Berea ridge.',
    imageCaption: 'Eastward view · First light',
  },
  {
    period: 'Afternoon',
    time: '02:00',
    meridiem: 'PM',
    title: 'The veranda hour.',
    body: 'By two, the veranda is in shade. A book, a cane chair, a breeze that has travelled up the hill from the sea. The kind of afternoon that turns into an evening before you notice.',
    image: veranda,
    imageAlt: 'The shaded veranda mid-afternoon, cane chair and quiet.',
    imageCaption: 'Veranda · Afternoon shade',
  },
  {
    period: 'Evening',
    time: '07:30',
    meridiem: 'PM',
    title: 'A house that holds.',
    body: 'The lounge fills with lamplight after sunset. A century-old building keeps its own pace — wooden floors, soft pastel walls, the gentle ticking of a clock somewhere down the hall.',
    image: lounge,
    imageAlt: 'The shared lounge at dusk, warm lamplight on wooden floors.',
    imageCaption: 'Lounge · After sunset',
  },
];
