import { BaseEntity } from "./common";

export interface Company extends BaseEntity {
  name: string;
  slug: string;
  description: string;
  logoUrl?: string;
  websiteUrl?: string;
  website?: string;
  email: string;
  phone?: string;
  status: "PENDING" | "ACTIVE" | "SUSPENDED" | "VERIFIED" | "NEEDS_ENRICHMENT" | "REJECTED";
  userId: string;
  categoryId: string;
  countryId: string;
  stateId?: string;
  cityId?: string;

  // New fields requested for production readiness
  country?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  distanceKm?: number;
  rating?: number;
  reviewCount?: number;
  tier?: number;
  completenessScore?: number;
  categorySlug?: string;
  
  // Relations and scalar fields from backend
  employees?: string | number;
  revenue?: string;
  hqAddress?: string;
  ceo?: string;
  foundedYear?: number | string;
  stockExchange?: string;
  ticker?: string;
  aboutDescription?: string;
  
  categories?: any[];
  facilities?: any[];
  news?: any[];
  patents?: any[];
  products?: any[];
  executives?: any[];
  clinicalTrials?: any[];
  publications?: any[];
  jobs?: any[];
  documents?: any[];
  subsidiaries?: any[];
  ads?: any[];
  competitorsAsSource?: any[];
  competitorsAsTarget?: any[];
  relatedCompanies?: any[];
  
  _count?: {
    facilities?: number;
    products?: number;
    clinicalTrials?: number;
    news?: number;
    patents?: number;
    executives?: number;
  };
  
  [key: string]: any;
}
