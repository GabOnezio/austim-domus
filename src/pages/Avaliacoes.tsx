import React, { useState } from 'react';
import { useValuationStore } from '@/stores/valuation';
import { Property, PropertyType } from '@/types';
import { ValuationTree } from '@/components/ValuationTree';
import { 
  Building, 
  Plus, 
  MapPin,
  Home,
  FileText,
  Calculator
} from '@/components/Icons';

type NewPropertyState = {
  type: PropertyType;
  address: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  garage: number;
  features: string[];
  coordinates: { lat: number; lng: number };
};

const initialNewProperty: NewPropertyState = {
  type: 'apartamento',
  address: '',
  area: 0,
  bedrooms: 0,
  bathrooms: 0,
  garage: 0,
  features: [],
  coordinates: { lat: 0, lng: 0 },
};

export const Avaliacoes: React.FC = () => {
  const { 
    properties, 
    selectedProperty, 
    addProperty, 
    setSelectedProperty 
  } = useValuationStore();
  
  const [showNewProperty, setShowNewProperty] = useState(false);
  const [newProperty, setNewProperty] = useState<NewPropertyState>(initialNewProperty);

  const propertyTypes = [
    { value: 'apartamento', label: 'Apartamento', icon: Building },
    { value: 'casa', label: 'Casa', icon: Home },
    { value: 'sala_comercial', label: 'Sala Comercial', icon: Building },
    { value: 'loja', label: 'Loja', icon: Building },
    { value: 'galpao', label: 'Galpão', icon: Building },
    { value: 'terreno', label: 'Terreno', icon: MapPin },
  ];

  const handleCreateProperty = () => {
    if (!newProperty.address.trim() || newProperty.area <= 0) {
      return;
    }

    const property: Property = {
      id: `property_${Date.now()}`,
      address: newProperty.address,
      type: newProperty.type,
      area: newProperty.area,
      bedrooms: newProperty.bedrooms || undefined,
      bathrooms: newProperty.bathrooms || undefined,
      garage: newProperty.garage || undefined,
      features: newProperty.features,
      coordinates: newProperty.coordinates,
      images: [],
      marketData: {
        averagePrice: 0,
        priceRange: [0, 0],
        similarProperties: 0,
        daysOnMarket: 0,
        appreciationRate: 0,
      },
    };
    
    addProperty(property);
    setSelectedProperty(property);
    setShowNewProperty(false);
    setNewProperty({ ...initialNewProperty });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Minhas Avaliações</h1>
            <p className="text-gray-600 mt-1">Gerencie seus imóveis e cenários de avaliação</p>
          </div>
          <button
            onClick={() => setShowNewProperty(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
            Novo Imóvel
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lista de Imóveis */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Imóveis</h2>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {properties.length === 0 ? (
                <div className="p-8 text-center">
                  <Building className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500">Nenhum imóvel cadastrado</p>
                  <p className="text-sm text-gray-400 mt-1">Crie seu primeiro imóvel para começar</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-200">
                  {properties.map((property) => {
                    const TypeIcon = propertyTypes.find(t => t.value === property.type)?.icon || Building;
                    const bedrooms = property.bedrooms ?? 0;
                    const averagePrice = property.marketData?.averagePrice ?? 0;
                    
                    return (
                      <div
                        key={property.id}
                        className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${
                          selectedProperty?.id === property.id ? 'bg-primary-50 border-r-2 border-primary-500' : ''
                        }`}
                        onClick={() => setSelectedProperty(property)}
                      >
                        <div className="flex items-start">
                          <TypeIcon className="w-5 h-5 text-primary-600 mt-0.5 mr-3 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-gray-900 truncate">
                              {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
                            </h3>
                            <p className="text-sm text-gray-600 truncate">{property.address}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs text-gray-500">{property.area} m²</span>
                              {bedrooms > 0 && (
                                <span className="text-xs text-gray-500">• {bedrooms} quartos</span>
                              )}
                            </div>
                            {averagePrice > 0 && (
                              <p className="text-sm font-medium text-primary-600 mt-1">
                                R$ {averagePrice.toLocaleString('pt-BR')}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Área de Trabalho */}
        <div className="lg:col-span-2">
          {selectedProperty ? (
            <div className="space-y-6">
              {/* Detalhes do Imóvel */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Detalhes do Imóvel</h2>
                  <button className="text-primary-600 hover:text-primary-500">
                    <FileText className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Tipo</dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {selectedProperty.type.charAt(0).toUpperCase() + selectedProperty.type.slice(1)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Área</dt>
                    <dd className="mt-1 text-sm text-gray-900">{selectedProperty.area} m²</dd>
                  </div>
                  {(selectedProperty.bedrooms ?? 0) > 0 && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Quartos</dt>
                      <dd className="mt-1 text-sm text-gray-900">{selectedProperty.bedrooms}</dd>
                    </div>
                  )}
                  {(selectedProperty.bathrooms ?? 0) > 0 && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Banheiros</dt>
                      <dd className="mt-1 text-sm text-gray-900">{selectedProperty.bathrooms}</dd>
                    </div>
                  )}
                  {(selectedProperty.garage ?? 0) > 0 && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Vagas</dt>
                      <dd className="mt-1 text-sm text-gray-900">{selectedProperty.garage}</dd>
                    </div>
                  )}
                </div>
                
                {selectedProperty.features.length > 0 && (
                  <div className="mt-4">
                    <dt className="text-sm font-medium text-gray-500">Características</dt>
                    <dd className="mt-1 flex flex-wrap gap-2">
                      {selectedProperty.features.map((feature, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                        >
                          {feature}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}
              </div>

              {/* Árvore de Cenários */}
              <ValuationTree propertyId={selectedProperty.id} />
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12">
              <div className="text-center">
                <Calculator className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Selecione um imóvel</h3>
                <p className="text-gray-500">Escolha um imóvel da lista para começar a avaliação</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal de Novo Imóvel */}
      {showNewProperty && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Cadastrar Novo Imóvel</h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tipo do Imóvel
                  </label>
                  <select
                    value={newProperty.type}
                    onChange={(e) => setNewProperty({ ...newProperty, type: e.target.value as PropertyType })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    {propertyTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Área (m²)
                  </label>
                  <input
                    type="number"
                    value={newProperty.area}
                    onChange={(e) => setNewProperty({ ...newProperty, area: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    min="0"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Endereço
                </label>
                <input
                  type="text"
                  value={newProperty.address}
                  onChange={(e) => setNewProperty({ ...newProperty, address: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Ex: Rua Exemplo, 123 - Bairro, Cidade, UF"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Quartos
                  </label>
                  <input
                    type="number"
                    value={newProperty.bedrooms}
                    onChange={(e) => setNewProperty({ ...newProperty, bedrooms: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    min="0"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Banheiros
                  </label>
                  <input
                    type="number"
                    value={newProperty.bathrooms}
                    onChange={(e) => setNewProperty({ ...newProperty, bathrooms: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    min="0"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Vagas
                  </label>
                  <input
                    type="number"
                    value={newProperty.garage}
                    onChange={(e) => setNewProperty({ ...newProperty, garage: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    min="0"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowNewProperty(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                Cancelar
              </button>
              <button
                onClick={handleCreateProperty}
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
              >
                Cadastrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
