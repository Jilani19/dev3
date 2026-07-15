<<<<<<< HEAD
import { api } from "@/lib/axios";
=======
import { api } from "../../../lib/axios";
>>>>>>> 7b6a22950e45d1f175e364b0ebf3835dcdc374ae

export interface Company {
  id: string;
  slug: string;
  categorySlug?: string;

  name: string;
  description: string;

  logoUrl?: string;
  coverUrl?: string;
  website?: string;

  verified: boolean;

  country: string;
  state?: string;
  city?: string;

  category: string;
  industry: string;

  companyType?: string;
  ownership?: string;

  founded: string;
  employees: string;

  certifications?: string[];
  products?: string[];
  services?: string[];

  rating?: number;
  reviewCount?: number;

  tier?: number | string;
  completenessScore?: number;

  color?: string;
  initials?: string;

  addedAt: string;

  socialLinks?: {
    linkedin?: string;
    twitter?: string;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface CompanyFilters {
  search?: string;
  country?: string;
  state?: string;
  city?: string;
  category?: string;
  industry?: string;
  companyType?: string;
  certifications?: string[];
  employeeSize?: string;
  revenueRange?: string;
  products?: string;
  page?: number;
  pageSize?: number;
  sort?: string;
}

export const companyService = {
  getCompanies: async (
    filters: CompanyFilters
  ): Promise<PaginatedResponse<Company>> => {
    const response = await api.get("/api/v1/company", {
      params: filters,
    });

<<<<<<< HEAD
class CompanyService {
  async getCompanies(filters: CompanyFilters): Promise<CompanyResponse> {
    try {
      const response = await api.get("/api/v1/company", { params: filters });
      return response.data;
    } catch (error) {
      console.error("API error fetching companies:", error);
      return { data: [], total: 0, page: 1, pageSize: 12, totalPages: 1 };
    }
  }

  async getStats() {
    try {
      const response = await api.get("/api/v1/company/stats");
      return response.data;
    } catch (e) {
      return {
        total: 0,
        pharmaceuticals: 0,
        biotech: 0,
        injectables: 0,
        medicalDevices: 0
      };
    }
  }
}
=======
    return response.data;
  },

  getCompanyBySlug: async (slug: string): Promise<Company> => {
    const response = await api.get(`/api/v1/company/${slug}`);
    return response.data;
  },
>>>>>>> 7b6a22950e45d1f175e364b0ebf3835dcdc374ae

  getStats: async () => {
    const response = await api.get("/api/v1/company/stats");
    return response.data;
  },
};
