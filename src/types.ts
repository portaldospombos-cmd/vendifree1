export type Market = 'usvi' | 'polynesia';
export type Continent = 'África' | 'Ásia' | 'Europa' | 'América do Norte' | 'América do Sul' | 'Oceânia';
export type Category = 'villas' | 'realestate' | 'hotels' | 'cars';
export type PublicTab = 'home' | Category;
export type AdminTab = 'dashboard' | 'listings' | 'bookings' | 'ambassadors' | 'system';
export type AmbassadorTab = 'amb-dashboard' | 'amb-earnings' | 'amb-listings' | 'amb-services' | 'amb-highlights' | 'amb-profile';
export type UserTab = 'user-bookings' | 'user-listings' | 'user-favourites' | 'user-profile';
export type AppMode = 'public' | 'admin' | 'ambassador' | 'user' | 'seller';
export type UserRole = 'admin' | 'ambassador' | 'user' | 'seller';
export type LoginTarget = 'admin' | 'ambassador' | 'user' | 'seller' | null;
export type AmbassadorStatus = 'new' | 'contacted' | 'interested' | 'active' | 'rejected';
export type AmbassadorPlatform = 'vendifree' | 'usvi' | 'both';
export type PropertyStatus = 'disponível' | 'reservado' | 'negociação' | 'vendido' | 'alugado';
export type BookingType = 'reserva' | 'visita' | 'proposta';

export interface Property {
  id: string;
  market: Market;
  category: Category;
  title: string;
  location: string;
  island: string;
  price: number;
  priceUnit: 'night' | 'week' | 'sale' | 'day';
  bedrooms?: number;
  bathrooms?: number;
  sqft?: number;
  guests?: number;
  rating: number;
  reviews: number;
  description: string;
  amenities: string[];
  featured: boolean;
  status: PropertyStatus;
  images: string[];
  virtualTourUrl?: string;
  specs: {
    metragem: number;
    suites: number;
    piscinas: number;
    marina: boolean;
    heliporto: boolean;
    extras: string[];
  };
  cardClass: string;
  iconEmoji: string;
  ambassadorId?: string;
}

export interface Booking {
  id: string;
  propertyId: string;
  propertyTitle: string;
  guestName: string;
  guestEmail: string;
  checkIn: string;
  checkOut?: string;
  guests: number;
  totalPrice: number;
  type: BookingType;
  proposalAmount?: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'em negociação' | 'terminado';
  createdAt: string;
  ambassadorId?: string;
}

export interface Ambassador {
  id: string;
  name: string;
  location: string;
  territory: string;
  platform: AmbassadorPlatform;
  niche: string;
  followers: number;
  network: string;
  fitScore: number;
  status: AmbassadorStatus;
  email: string;
  notes?: string;
  monthlyEarnings?: number;
  rating?: number;
  dealsCompleted?: number;
  taxId?: string;
  linkedin?: string;
  experience?: string;
}

export interface AdminStats {
  totalRevenue: number;
  monthlyRevenue: number;
  premiumRevenue: number;
  commissionRevenue: number;
  totalBookings: number;
  activeListings: number;
  activeAmbassadors: number;
  conversionRate: number;
  pendingProposals: number;
  completedDeals: number;
  byStatus: {
    disponível: number;
    reservado: number;
    negociação: number;
    vendido: number;
    alugado: number;
  };
}

export interface UserAccount {
  id: string;
  email: string;
  password: string;
  role: UserRole;
  name: string;
  ambassadorId?: string;
  phone?: string;
  nif?: string;
  address?: string;
  city?: string;
  postalCode?: string;
}
