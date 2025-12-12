// Exemplo de integração com backend
// Este arquivo deve ser renomeado para api.ts e implementado conforme necessário

import { ValuationScenario, SearchParams } from '@/types';

class ApiService {
  private baseURL: string;
  
  constructor(baseURL: string = 'http://localhost:3000/api') {
    this.baseURL = baseURL;
  }

  // Configurar headers com autenticação
  private getHeaders() {
    const token = localStorage.getItem('auth-token');
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  }

  // Buscar imóveis com IA
  async searchProperties(params: SearchParams): Promise<any> {
    try {
      const response = await fetch(`${this.baseURL}/properties/search`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(params)
      });
      
      if (!response.ok) throw new Error('Erro na busca');
      
      return await response.json();
    } catch (error) {
      console.error('Erro ao buscar propriedades:', error);
      throw error;
    }
  }

  // Salvar avaliação
  async saveValuation(scenario: ValuationScenario): Promise<ValuationScenario> {
    try {
      const response = await fetch(`${this.baseURL}/valuations`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(scenario)
      });
      
      if (!response.ok) throw new Error('Erro ao salvar avaliação');
      
      return await response.json();
    } catch (error) {
      console.error('Erro ao salvar avaliação:', error);
      throw error;
    }
  }

  // Buscar avaliações do usuário
  async getUserValuations(): Promise<ValuationScenario[]> {
    try {
      const response = await fetch(`${this.baseURL}/valuations/user`, {
        headers: this.getHeaders()
      });
      
      if (!response.ok) throw new Error('Erro ao buscar avaliações');
      
      return await response.json();
    } catch (error) {
      console.error('Erro ao buscar avaliações:', error);
      throw error;
    }
  }

  // Exportar laudo em PDF
  async exportReport(valuationId: string): Promise<Blob> {
    try {
      const response = await fetch(`${this.baseURL}/valuations/${valuationId}/export`, {
        headers: this.getHeaders()
      });
      
      if (!response.ok) throw new Error('Erro ao exportar laudo');
      
      return await response.blob();
    } catch (error) {
      console.error('Erro ao exportar laudo:', error);
      throw error;
    }
  }
}

export const apiService = new ApiService();
