export type HeritageSite = {
  id: string;
  name: string;
  description: string;
  location: string;
  era?: string;
  imageUrl?: string;
};

/** Build /Timages URL (handles spaces in filenames) */
export function timagesUrl(filename: string) {
  return `/Timages/${encodeURIComponent(filename)}`;
}

/** One image per site — no duplicate BCS / museum slides */
export const heritageCarouselItems: HeritageSite[] = [
  {
    id: 'blood-compact',
    name: 'Blood Compact Site (Bool)',
    description:
      'Historic ground of the Sandugo, the first treaty of friendship between Filipino chieftain Datu Sikatuna and Spanish explorer Miguel López de Legazpi in 1565.',
    location: 'Bool District, Tagbilaran City',
    era: '1565',
    imageUrl: timagesUrl('BCS.webp'),
  },
  {
    id: 'balili-heritage-house',
    name: 'Balili Heritage House',
    description:
      'A preserved heritage home reflecting Boholano architecture and the lived history of Tagbilaran\'s families and communities.',
    location: 'Balili, Tagbilaran City',
    era: 'Heritage home',
    imageUrl: timagesUrl('Balili Heritage House (4).webp'),
  },
  {
    id: 'bohol-blades',
    name: 'Bohol Blades',
    description:
      'Traditional craftsmanship and local industry celebrating Bohol\'s metalwork heritage and artisan culture in Tagbilaran.',
    location: 'Tagbilaran City',
    imageUrl: timagesUrl('Bohol Blades (3).webp'),
  },
  {
    id: 'capt-salazar-monument',
    name: 'Capt. Salazar Monument',
    description:
      'A civic memorial honoring Captain Salazar and the values of service, courage, and community in Tagbilaran City.',
    location: 'Tagbilaran City',
    era: 'Memorial',
    imageUrl: timagesUrl('Capt. Salazar Monument (1).webp'),
  },
  {
    id: 'city-lights',
    name: 'City Lights of Tagbilaran',
    description:
      'The capital at night, where modern life meets heritage, along the streets and plazas of the City of Peace and Friendship.',
    location: 'Downtown Tagbilaran City',
    imageUrl: timagesUrl('City Lights of Tagbilaran (8).webp'),
  },
  {
    id: 'bohol-museum',
    name: 'Bohol National Museum (Tagbilaran)',
    description:
      'Preserves Boholano artifacts, natural history, and cultural collections that tell the story of the island and its capital.',
    location: 'Tagbilaran City',
    era: 'Cultural institution',
    imageUrl: timagesUrl('MUSEUM.webp'),
  },
  {
    id: 'old-house-poblacion',
    name: 'Old House in Poblacion',
    description:
      'Spanish-era influences and Boholano design in the heart of the poblacion, a window into Tagbilaran\'s colonial past.',
    location: 'Poblacion, Tagbilaran City',
    era: 'Historic structure',
    imageUrl: timagesUrl('Old House in Poblacion 1 (3).webp'),
  },
  {
    id: 'tubig-dako-taloto',
    name: 'Tubig Dako in Taloto',
    description:
      'A natural landmark and community touchstone in Taloto, part of Tagbilaran\'s landscape, stories, and local identity.',
    location: 'Taloto, Tagbilaran City',
    imageUrl: timagesUrl('Tubig Dako in Taloto (1).webp'),
  },
];

export const tagbilaranHeritageSites: HeritageSite[] = [
  ...heritageCarouselItems,
  {
    id: 'st-joseph-cathedral',
    name: 'St. Joseph the Worker Cathedral',
    description:
      'The seat of the Diocese of Tagbilaran and a landmark of Spanish colonial faith architecture in the heart of the city.',
    location: 'C.P.G. East Avenue, Tagbilaran City',
    era: '1700s-1800s',
  },
  {
    id: 'city-hall',
    name: 'Tagbilaran City Hall & Plaza',
    description:
      'The civic center of the City of Peace and Friendship, home to local government and public gatherings overlooking the plaza.',
    location: 'J.S. Torralba Street, Tagbilaran City',
  },
  {
    id: 'plaza-rizal',
    name: 'Plaza Rizal',
    description:
      'A central public square honoring Dr. José Rizal, hosting community events, monuments, and the pulse of downtown Tagbilaran.',
    location: 'Rizal Avenue, Tagbilaran City',
  },
];
