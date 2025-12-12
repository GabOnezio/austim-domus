import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { ValuationScenario, Property, ValuationMethod } from '@/types';

interface ValuationState {
  properties: Property[];
  scenarios: ValuationScenario[];
  selectedProperty: Property | null;
  selectedScenario: ValuationScenario | null;
  
  // Actions
  addProperty: (property: Property) => void;
  setSelectedProperty: (property: Property | null) => void;
  addScenario: (scenario: ValuationScenario) => void;
  updateScenario: (id: string, updates: Partial<ValuationScenario>) => void;
  setSelectedScenario: (scenario: ValuationScenario | null) => void;
  duplicateScenario: (id: string, newName: string) => void;
  getScenariosByProperty: (propertyId: string) => ValuationScenario[];
  getScenariosByMethod: (method: ValuationMethod) => ValuationScenario[];
}

export const useValuationStore = create<ValuationState>()(
  immer((set, get) => ({
    properties: [],
    scenarios: [],
    selectedProperty: null,
    selectedScenario: null,
    
    addProperty: (property) => 
      set((state) => {
        state.properties.push(property);
      }),
    
    setSelectedProperty: (property) => 
      set((state) => {
        state.selectedProperty = property;
      }),
    
    addScenario: (scenario) => 
      set((state) => {
        state.scenarios.push(scenario);
      }),
    
    updateScenario: (id, updates) => 
      set((state) => {
        const index = state.scenarios.findIndex(s => s.id === id);
        if (index !== -1) {
          state.scenarios[index] = { ...state.scenarios[index], ...updates };
        }
      }),
    
    setSelectedScenario: (scenario) => 
      set((state) => {
        state.selectedScenario = scenario;
      }),
    
    duplicateScenario: (id, newName) => 
      set((state) => {
        const original = state.scenarios.find(s => s.id === id);
        if (original) {
          const duplicate: ValuationScenario = {
            ...original,
            id: `${id}_copy_${Date.now()}`,
            name: newName,
            version: original.version + 1,
            parentScenario: id,
            status: 'draft',
            createdAt: new Date(),
            updatedAt: new Date(),
          };
          state.scenarios.push(duplicate);
        }
      }),
    
    getScenariosByProperty: (propertyId) => {
      return get().scenarios.filter(s => s.propertyId === propertyId);
    },
    
    getScenariosByMethod: (method) => {
      return get().scenarios.filter(s => s.method === method);
    },
  }))
);