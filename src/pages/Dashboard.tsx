import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/auth';
import { useValuationStore } from '@/stores/valuation';
import { ValuationService } from '@/services/valuation';
import { 
  Building, 
  Plus, 
  Search,
  MapPin,
  Dollar,
  TrendingUp,
  Clock,
  FileText
} from '@/components/Icons';
import { Property, SearchParams } from '@/types';

export const Dashboard: React.FC = () => {
  const { user } = useAuthStore();
  const { properties, addProperty, setSelectedProperty } = useValuationStore();
  const valuationService = ValuationService.getInstance();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchRadius, setSearchRadius] = useState(5);
  const [searchResults, setSearchResults] = useState<Property[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  // Estatísticas mockadas
  const stats = {
    totalEvaluations: 24,
    thisMonth: 8,
    inProgress: 3,
    completed: 21,
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    try {
      const params: SearchParams = {
        location: searchQuery,
        radius: searchRadius,
      };
      
      const results = await valuationService.searchProperties(params);
      setSearchResults(results.properties);
    } catch (error) {
      console.error('Erro na busca:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handlePropertySelect = (property: Property) => {
    addProperty(property);
    setSelectedProperty(property);
    setShowSearch(false);
    setSearchResults([]);
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Bem-vindo, {user?.name}!
            </h1>
            <p className="text-gray-600 mt-1">
              {user?.role === 'admin' ? 'Painel Administrativo' : 'Painel de Avaliações'}
            </p>
          </div>
          <Link
            to="/avaliacoes"
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
            Nova Avaliação
          </Link>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FileText className="w-8 h-8 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Total Avaliações</dt>
                <dd className="text-3xl font-bold text-gray-900">{stats.totalEvaluations}</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Em Andamento</dt>
                <dd className="text-3xl font-bold text-gray-900">{stats.inProgress}</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Este Mês</dt>
                <dd className="text-3xl font-bold text-gray-900">{stats.thisMonth}</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Dollar className="w-8 h-8 text-blue-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Valor Médio</dt>
                <dd className="text-3xl font-bold text-gray-900">R$ 1.2M</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Busca de Imóveis com IA */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Busca Inteligente de Imóveis</h2>
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
            >
              <Search className="w-4 h-4" />
              {showSearch ? 'Fechar Busca' : 'Nova Busca'}
            </button>
          </div>
        </div>

        {showSearch && (
          <div className="p-6 border-b border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Localização
                </label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Ex: São Paulo, SP"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Raio (km)
                </label>
                <select
                  value={searchRadius}
                  onChange={(e) => setSearchRadius(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value={1}>1 km</option>
                  <option value={5}>5 km</option>
                  <option value={10}>10 km</option>
                  <option value={25}>25 km</option>
                </select>
              </div>
              
              <div className="flex items-end">
                <button
                  onClick={handleSearch}
                  disabled={isSearching}
                  className="w-full py-2 px-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  {isSearching ? 'Buscando...' : 'Buscar'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Resultados da Busca */}
        {searchResults.length > 0 && (
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Imóveis Encontrados ({searchResults.length})
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {searchResults.map((property) => (
                <div
                  key={property.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200 cursor-pointer"
                  onClick={() => handlePropertySelect(property)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900">{property.type}</h4>
                      <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3" />
                        {property.address}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-primary-600">
                      R$ {property.marketData?.averagePrice.toLocaleString('pt-BR')}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                    <div>
                      <span className="block font-medium">Área</span>
                      <span>{property.area} m²</span>
                    </div>
                    {property.bedrooms && (
                      <div>
                        <span className="block font-medium">Quartos</span>
                        <span>{property.bedrooms}</span>
                      </div>
                    )}
                    {property.bathrooms && (
                      <div>
                        <span className="block font-medium">Banheiros</span>
                        <span>{property.bathrooms}</span>
                      </div>
                    )}
                  </div>
                  
                  {property.features.length > 0 && (
                    <div className="mt-3">
                      <span className="text-xs text-gray-500">
                        {property.features.slice(0, 3).join(' • ')}
                        {property.features.length > 3 && ' • ...'}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Imóveis Recentes */}
      {properties.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Imóveis Avaliados Recentemente</h2>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {properties.slice(0, 5).map((property) => (
                <div
                  key={property.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                  onClick={() => setSelectedProperty(property)}
                >
                  <div className="flex items-center">
                    <Building className="w-8 h-8 text-primary-600 mr-4" />
                    <div>
                      <h3 className="font-medium text-gray-900">{property.type}</h3>
                      <p className="text-sm text-gray-600">{property.address}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      R$ {property.marketData?.averagePrice.toLocaleString('pt-BR')}
                    </p>
                    <p className="text-sm text-gray-500">{property.area} m²</p>
                  </div>
                </div>
              ))}
            </div>
            
            {properties.length > 5 && (
              <div className="mt-6 text-center">
                <Link
                  to="/avaliacoes"
                  className="text-primary-600 hover:text-primary-500 font-medium"
                >
                  Ver todos os imóveis →
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
