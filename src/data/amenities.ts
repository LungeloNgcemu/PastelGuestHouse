export type AmenityIcon =
  | 'heritage'
  | 'parking'
  | 'wifi'
  | 'view'
  | 'breakfast'
  | 'trail'
  | 'beach'
  | 'nosmoke';

export interface Amenity {
  title: string;
  detail: string;
  icon: AmenityIcon;
}

export const amenities: Amenity[] = [
  { icon: 'heritage',  title: 'Heritage building',     detail: 'A working 1903 colonial guesthouse.' },
  { icon: 'parking',   title: 'Secure parking',        detail: 'On-site, off-street, behind the gate.' },
  { icon: 'wifi',      title: 'Free Wi-Fi',            detail: 'Throughout the property.' },
  { icon: 'view',      title: 'Bay & CBD views',       detail: 'From the veranda, lounge and rooms.' },
  { icon: 'breakfast', title: 'Coffee & rusks',        detail: 'Stocked daily for guests in the lounge.' },
  { icon: 'trail',     title: 'Walk to Musgrave',      detail: 'Cafés, restaurants and shops nearby.' },
  { icon: 'beach',     title: '10 min to the beach',   detail: 'Straight down the hill to the Golden Mile.' },
  { icon: 'nosmoke',   title: 'Non-smoking',           detail: 'Indoors. Smoking permitted on the veranda.' },
];
