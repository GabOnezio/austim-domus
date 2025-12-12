import React, { useState } from 'react';
import { useValuationStore } from '@/stores/valuation';
import { ValuationScenario, ValuationMethod } from '@/types';
import { 
  Plus, 
  File, 
  Dollar, 
  Building,
  Tree,
  CheckCircle,
  Clock,
  Edit3
} from '@/components/Icons';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface ValuationTreeProps {
  propertyId: string;
}

export const ValuationTree: React.FC<ValuationTreeProps> = ({ propertyId }) => {
  const { 
    scenarios, 
    selectedScenario, 
    addScenario, 
    setSelectedScenario,
    duplicateScenario 
  } = useValuationStore();
  
  const [showNewScenario, setShowNewScenario] = useState(false);
  const [newScenarioName, setNewScenarioName] = useState('');
  const [newScenarioMethod, setNewScenarioMethod] = useState<ValuationMethod>('comparativo');

  const propertyScenarios = scenarios.filter(s => s.propertyId === propertyId);

  const handleCreateScenario = () => {
    if (newScenarioName.trim()) {
      const newScenario: ValuationScenario = {
        id: `scenario_${Date.now()}`,
        propertyId,
        name: newScenarioName,
        method: newScenarioMethod,
        assumptions: [],
        calculations: [],
        result: {
          finalValue: 0,
          confidenceScore: 0,
          uncertaintyRange: [0, 0],
          methodUsed: newScenarioMethod,
          lastUpdated: new Date(),
        },
        version: 1,
        status: 'draft',
        createdAt: new Date(),
        updatedAt: new Date(),
        createdBy: 'user_id', // Pegar do auth store
      };
      
      addScenario(newScenario);
      setNewScenarioName('');
      setShowNewScenario(false);
    }
  };

  const getMethodIcon = (method: ValuationMethod) => {
    switch (method) {
      case 'comparativo': return <Building className="w-4 h-4" />;
      case 'custo': return <Dollar className="w-4 h-4" />;
      case 'renda': return <File className="w-4 h-4" />;
      default: return <Tree className="w-4 h-4" />;
    }
  };

  const getMethodColor = (method: ValuationMethod) => {
    switch (method) {
      case 'comparativo': return 'bg-blue-100 text-blue-800';
      case 'custo': return 'bg-green-100 text-green-800';
      case 'renda': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'final': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'review': return <Clock className="w-4 h-4 text-yellow-500" />;
      default: return <Edit3 className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Árvore de Cenários</h3>
          <button
            onClick={() => setShowNewScenario(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
            Novo Cenário
          </button>
        </div>
      </div>

      <div className="p-6">
        {/* Timeline */}
        <div className="relative">
          {/* Linha do tempo */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
          
          {propertyScenarios.length === 0 ? (
            <div className="text-center py-12">
              <Tree className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">Nenhum cenário criado ainda</p>
              <p className="text-sm text-gray-400 mt-1">Clique em "Novo Cenário" para começar</p>
            </div>
          ) : (
            <div className="space-y-6">
              {propertyScenarios.map((scenario) => (
                <div key={scenario.id} className="relative flex items-start">
                  {/* Marcador do nó */}
                  <div className="relative z-10 flex items-center justify-center w-16 h-16">
                    <div className="w-4 h-4 bg-white border-2 border-primary-600 rounded-full"></div>
                  </div>
                  
                  {/* Card do cenário */}
                  <div 
                    className={`flex-1 ml-4 bg-white border rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer ${
                      selectedScenario?.id === scenario.id ? 'border-primary-500 ring-2 ring-primary-200' : 'border-gray-200'
                    }`}
                    onClick={() => setSelectedScenario(scenario)}
                  >
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900">{scenario.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getMethodColor(scenario.method)}`}>
                              {getMethodIcon(scenario.method)}
                              {scenario.method}
                            </span>
                            <span className="text-xs text-gray-500">v{scenario.version}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(scenario.status)}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              duplicateScenario(scenario.id, `${scenario.name} (cópia)`);
                            }}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      
                      {scenario.result.finalValue > 0 && (
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-2xl font-bold text-gray-900">
                              R$ {scenario.result.finalValue.toLocaleString('pt-BR')}
                            </p>
                            <p className="text-sm text-gray-500">
                              Confiança: {(scenario.result.confidenceScore * 100).toFixed(0)}%
                            </p>
                          </div>
                          <div className="text-right text-sm text-gray-500">
                            <p>{format(scenario.updatedAt, 'dd/MM/yyyy', { locale: ptBR })}</p>
                            <p>{format(scenario.updatedAt, 'HH:mm', { locale: ptBR })}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal de novo cenário */}
      {showNewScenario && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Novo Cenário</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome do Cenário
                </label>
                <input
                  type="text"
                  value={newScenarioName}
                  onChange={(e) => setNewScenarioName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Ex: Análise Base - Método Comparativo"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Método Avaliativo
                </label>
                <select
                  value={newScenarioMethod}
                  onChange={(e) => setNewScenarioMethod(e.target.value as ValuationMethod)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="comparativo">Comparativo de Mercado</option>
                  <option value="custo">Custo de Reprodução</option>
                  <option value="renda">Capitalização de Renda</option>
                </select>
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowNewScenario(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                Cancelar
              </button>
              <button
                onClick={handleCreateScenario}
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
              >
                Criar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};