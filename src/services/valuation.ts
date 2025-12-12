import { 
  Property, 
  ValuationMethod, 
  ValuationScenario, 
  ValuationResult, 
  SearchParams, 
  AIPropertyRecommendation 
} from '@/types';

export class ValuationService {
  private static instance: ValuationService;
  
  static getInstance(): ValuationService {
    if (!ValuationService.instance) {
      ValuationService.instance = new ValuationService();
    }
    return ValuationService.instance;
  }

  // Método Comparativo de Mercado
  calculateComparativeValue(property: Property, comparables: Property[]): ValuationResult {
    if (comparables.length === 0) {
      throw new Error('Nenhum imóvel comparável disponível');
    }

    const prices = comparables.map(p => p.marketData?.averagePrice || 0).filter(p => p > 0);
    const averagePrice = prices.reduce((sum, price) => sum + price, 0) / prices.length;
    const pricePerM2 = averagePrice / property.area;
    
    const finalValue = pricePerM2 * property.area;
    
    // Calcular faixa de incerteza
    const minValue = finalValue * 0.9;
    const maxValue = finalValue * 1.1;
    
    return {
      finalValue,
      confidenceScore: Math.min(0.9, comparables.length / 10),
      uncertaintyRange: [minValue, maxValue],
      methodUsed: 'comparativo',
      lastUpdated: new Date(),
    };
  }

  // Método de Custo
  calculateCostValue(property: Property, terrenoValue: number, construcaoCost: number): ValuationResult {
    // Calcular depreciação (simplificado) considerando tamanho do imóvel
    const idade = 10; // anos (exemplo)
    const vidaUtil = 50; // anos
    const areaAdjustmentFactor = Math.max(1, property.area / 100);
    const depreciacao = (idade / vidaUtil) * construcaoCost * areaAdjustmentFactor;
    const maintenanceReserve = property.area * 30;
    
    const finalValue = terrenoValue + construcaoCost - depreciacao + maintenanceReserve;
    
    return {
      finalValue,
      confidenceScore: 0.8,
      uncertaintyRange: [finalValue * 0.85, finalValue * 1.15],
      methodUsed: 'custo',
      lastUpdated: new Date(),
    };
  }

  // Método de Renda
  calculateIncomeValue(rentalIncome: number, capitalizationRate: number): ValuationResult {
    const finalValue = rentalIncome / (capitalizationRate / 100);
    
    return {
      finalValue,
      confidenceScore: 0.85,
      uncertaintyRange: [finalValue * 0.9, finalValue * 1.1],
      methodUsed: 'renda',
      lastUpdated: new Date(),
    };
  }

  // Buscar imóveis com IA (simulado)
  async searchProperties(params: SearchParams): Promise<AIPropertyRecommendation> {
    // Simular busca com IA
    const mockProperties: Property[] = [
      {
        id: 'prop_001',
        address: 'Rua Augusta, 200 - São Paulo, SP',
        type: 'apartamento',
        coordinates: { lat: -23.5505, lng: -46.6333 },
        area: 120,
        bedrooms: 3,
        bathrooms: 2,
        garage: 1,
        features: ['varanda', 'armários', 'piscina'],
        images: [],
        marketData: {
          averagePrice: 1200000,
          priceRange: [1000000, 1400000],
          similarProperties: 15,
          daysOnMarket: 45,
          appreciationRate: 0.08,
        },
      },
      {
        id: 'prop_002',
        address: 'Av. Paulista, 1000 - São Paulo, SP',
        type: 'sala_comercial',
        coordinates: { lat: -23.5617, lng: -46.6558 },
        area: 200,
        features: ['recepção', 'ar condicionado', 'vigilância'],
        images: [],
        marketData: {
          averagePrice: 2500000,
          priceRange: [2200000, 2800000],
          similarProperties: 8,
          daysOnMarket: 60,
          appreciationRate: 0.06,
        },
      },
    ];

    const normalizedLocation = params.location.toLowerCase();
    const filteredByLocation = mockProperties.filter((property) =>
      property.address.toLowerCase().includes(normalizedLocation)
    );
    const filteredByType = params.propertyType
      ? filteredByLocation.filter((property) => property.type === params.propertyType)
      : filteredByLocation;
    const filteredByArea = typeof params.minArea === 'number' || typeof params.maxArea === 'number'
      ? filteredByType.filter((property) => {
          const minCheck = typeof params.minArea !== 'number' || property.area >= params.minArea;
          const maxCheck = typeof params.maxArea !== 'number' || property.area <= params.maxArea;
          return minCheck && maxCheck;
        })
      : filteredByType;
    
    const properties = filteredByArea.length > 0 ? filteredByArea : mockProperties;
    const totalPrice = properties.reduce((sum, property) => sum + (property.marketData?.averagePrice || 0), 0);
    const avgPrice = properties.length ? totalPrice / properties.length : 0;
    const priceRanges = properties
      .map((property) => property.marketData?.priceRange)
      .filter((range): range is [number, number] => Array.isArray(range));
    const minPrice = priceRanges.length ? Math.min(...priceRanges.map((range) => range[0])) : 0;
    const maxPrice = priceRanges.length ? Math.max(...priceRanges.map((range) => range[1])) : 0;
    const daysOnMarketTotal = properties.reduce((sum, property) => sum + (property.marketData?.daysOnMarket || 0), 0);
    const appreciationTotal = properties.reduce((sum, property) => sum + (property.marketData?.appreciationRate || 0), 0);

    return {
      properties,
      marketInsights: {
        averagePrice: avgPrice,
        priceRange: [minPrice, maxPrice],
        similarProperties: properties.length,
        daysOnMarket: properties.length ? daysOnMarketTotal / properties.length : 0,
        appreciationRate: properties.length ? appreciationTotal / properties.length : 0,
      },
      valuationMethods: ['comparativo', 'renda'],
      confidenceScore: 0.88,
      recommendations: [
        'Mercado em alta na região',
        'Boa oportunidade de investimento',
        'Preço dentro da média do mercado'
      ],
    };
  }

  // Criar cenário de avaliação
  createScenario(
    propertyId: string,
    method: ValuationMethod,
    name: string,
    userId: string
  ): ValuationScenario {
    const scenario: ValuationScenario = {
      id: `scenario_${Date.now()}`,
      propertyId,
      name,
      method,
      assumptions: [],
      calculations: [],
      result: {
        finalValue: 0,
        confidenceScore: 0,
        uncertaintyRange: [0, 0],
        methodUsed: method,
        lastUpdated: new Date(),
      },
      version: 1,
      status: 'draft',
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: userId,
    };

    return scenario;
  }
}
