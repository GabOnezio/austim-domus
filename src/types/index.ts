export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin';
  subscription?: Subscription;
  createdAt: Date;
}

export interface Subscription {
  id: string;
  planId: string;
  status: 'active' | 'inactive' | 'cancelled';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
}

export interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
  bannerImage: string;
  paymentMethods: PaymentMethod[];
  stripePriceId?: string;
  isActive: boolean;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'stripe' | 'paypal' | 'pix';
}

export type PropertyType = 
  | 'apartamento'
  | 'casa'
  | 'sala_comercial'
  | 'loja'
  | 'galpao'
  | 'armazem'
  | 'terreno'
  | 'predio_comercial'
  | 'conjunto_comercial';

export interface Property {
  id: string;
  address: string;
  type: PropertyType;
  coordinates: {
    lat: number;
    lng: number;
  };
  area: number;
  bedrooms?: number;
  bathrooms?: number;
  garage?: number;
  features: string[];
  images: string[];
  marketData?: MarketData;
}

export interface MarketData {
  averagePrice: number;
  priceRange: [number, number];
  similarProperties: number;
  daysOnMarket: number;
  appreciationRate: number;
}

export type ValuationMethod = 'comparativo' | 'custo' | 'renda';

export interface ValuationScenario {
  id: string;
  propertyId: string;
  name: string;
  method: ValuationMethod;
  assumptions: ValuationAssumption[];
  calculations: Calculation[];
  result: ValuationResult;
  version: number;
  parentScenario?: string;
  status: 'draft' | 'review' | 'final';
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

export interface ValuationAssumption {
  id: string;
  parameter: string;
  value: number;
  unit: string;
  description: string;
}

export interface Calculation {
  id: string;
  step: string;
  formula: string;
  inputs: Record<string, number>;
  result: number;
  description: string;
}

export interface ValuationResult {
  finalValue: number;
  confidenceScore: number;
  uncertaintyRange: [number, number];
  methodUsed: ValuationMethod;
  lastUpdated: Date;
}

export interface SearchParams {
  location: string;
  radius: number;
  propertyType?: PropertyType;
  priceRange?: [number, number];
  minArea?: number;
  maxArea?: number;
  filters?: SearchFilters;
}

export interface SearchFilters {
  bedrooms?: number;
  bathrooms?: number;
  garage?: number;
  features?: string[];
  maxDaysOnMarket?: number;
}

export interface AIPropertyRecommendation {
  properties: Property[];
  marketInsights: MarketData;
  valuationMethods: ValuationMethod[];
  confidenceScore: number;
  recommendations: string[];
}

export interface AnalyticsData {
  totalEvaluations: number;
  evaluationsThisMonth: number;
  averageCompletionTime: number;
  churnRate: number;
  revenue: number;
  topPropertyTypes: Array<{ type: PropertyType; count: number }>;
  monthlyGrowth: Array<{ month: string; evaluations: number; revenue: number }>;
}