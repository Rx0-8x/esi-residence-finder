export interface RoomType {
  type: string;
  price: number;
  available: boolean;
}

export interface Amenity {
  name: string;
  icon: string;
}

export interface Residence {
  id: string;
  name: string;
  nameAr: string;
  address: string;
  addressAr: string;
  coordinates: [number, number]; // [latitude, longitude]
  distanceFromESI: number; // in km
  priceRange: {
    min: number;
    max: number;
  };
  roomTypes: RoomType[];
  availability: string;
  availabilityAr: string;
  leaseTerms: string;
  leaseTermsAr: string;
  amenities: Amenity[];
  contact: {
    phone: string;
    email: string;
  };
  images: string[];
  notes: string;
  notesAr: string;
  deposit: number;
  featured: boolean;
}

export type Language = 'fr' | 'ar';
