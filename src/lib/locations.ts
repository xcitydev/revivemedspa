export type DayHours = {
  days: string;
  hours: string;
};

export type Location = {
  slug: string;
  name: string;
  shortName: string;
  address: string;
  cityStateZip: string;
  phone: string;
  phoneHref: string;
  hours: DayHours[];
  mapsUrl: string;
  bookingUrl: string;
  neighborhood: string;
  rating: number;
  reviewCount: number;
};

export const locations: Location[] = [
  {
    slug: "highland-village",
    name: "Revive Primary Care & Med Spa — Highland Village",
    shortName: "Highland Village",
    address: "2570 FM 407 #160",
    cityStateZip: "Highland Village, TX 75077",
    phone: "(972) 236-7060",
    phoneHref: "tel:+19722367060",
    hours: [
      { days: "Mon – Fri", hours: "8:00 AM – 12:00 PM, 1:00 – 5:00 PM" },
      { days: "Saturday", hours: "8:00 AM – 2:00 PM" },
      { days: "Sunday", hours: "Closed" },
    ],
    mapsUrl:
      "https://www.google.com/maps/place/Revive+Primary+Care+%26+Med+Spa+-+Highland+Village/@33.0743092,-97.0693587,17z",
    bookingUrl: "tel:+19722367060",
    neighborhood: "Serving Highland Village, Flower Mound, Lewisville & Frisco",
    rating: 4.8,
    reviewCount: 306,
  },
  {
    slug: "highland-park",
    name: "Revive Primary Care & Med Spa — Highland Park",
    shortName: "Highland Park",
    address: "3330 Douglas Ave",
    cityStateZip: "Dallas, TX 75219",
    phone: "(469) 638-9368",
    phoneHref: "tel:+14696389368",
    hours: [
      { days: "Mon – Fri", hours: "9:00 AM – 6:00 PM" },
      { days: "Saturday", hours: "9:00 AM – 2:00 PM" },
      { days: "Sunday", hours: "Closed" },
    ],
    mapsUrl:
      "https://www.google.com/maps/place/Revive+Primary+Care+%26+Med+Spa+-+Highland+Park/@32.8145146,-96.8110973,17z",
    bookingUrl: "tel:+14696389368",
    neighborhood: "In Oak Lawn, serving Highland Park, Uptown & Downtown Dallas",
    rating: 4.8,
    reviewCount: 237,
  },
];
