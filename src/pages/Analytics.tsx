import React from 'react';
import { useAuthStore } from '@/stores/auth';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { 
  Users, 
  Dollar, 
  TrendingUp, 
  Calendar,
  FileText,
  MapPin,
  Building
} from '@/components/Icons';

export const Analytics: React.FC = () => {
  const { user } = useAuthStore();
  
  // Verificar se é admin
  if (user?.email !== 'eng.marcelo@cwbcivil.com.br') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Acesso Negado</h1>
          <p className="text-gray-600">Você não tem permissão para acessar esta página.</p>
        </div>
      </div>
    );
  }

  // Dados mockados para analytics
  const monthlyData = [
    { month: 'Jan', evaluations: 12, revenue: 24000, users: 8 },
    { month: 'Fev', evaluations: 18, revenue: 36000, users: 12 },
    { month: 'Mar', evaluations: 25, revenue: 50000, users: 18 },
    { month: 'Abr', evaluations: 22, revenue: 44000, users: 16 },
    { month: 'Mai', evaluations: 30, revenue: 60000, users: 22 },
    { month: 'Jun', evaluations: 28, revenue: 56000, users: 20 },
  ];

  const propertyTypeData = [
    { name: 'Apartamentos', value: 45, color: '#3b82f6' },
    { name: 'Casas', value: 25, color: '#10b981' },
    { name: 'Comercial', value: 20, color: '#f59e0b' },
    { name: 'Terrenos', value: 10, color: '#8b5cf6' },
  ];

  const userActivity = [
    { name: 'Ativos', value: 156, color: '#10b981' },
    { name: 'Inativos', value: 44, color: '#ef4444' },
  ];

  const stats = {
    totalUsers: 200,
    activeSubscriptions: 156,
    monthlyRevenue: 56000,
    totalEvaluations: 135,
    growth: 12.5,
    churnRate: 8.2,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Analytics Administrativo</h1>
            <p className="text-gray-600 mt-1">Dashboard completo de métricas do sistema</p>
          </div>
          <div className="flex items-center gap-4">
            <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option>Últimos 30 dias</option>
              <option>Últimos 3 meses</option>
              <option>Últimos 6 meses</option>
              <option>Último ano</option>
            </select>
            <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200">
              Exportar Relatório
            </button>
          </div>
        </div>
      </div>

      {/* Estatísticas Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 bg-primary-100 rounded-lg">
              <Users className="w-6 h-6 text-primary-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Total Usuários</dt>
                <dd className="text-2xl font-bold text-gray-900">{stats.totalUsers}</dd>
                <dd className="text-sm text-green-600">+{stats.growth}% este mês</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 bg-green-100 rounded-lg">
              <Dollar className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Receita Mensal</dt>
                <dd className="text-2xl font-bold text-gray-900">
                  R$ {(stats.monthlyRevenue / 1000).toFixed(0)}k
                </dd>
                <dd className="text-sm text-green-600">+8.5% vs mês anterior</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 bg-blue-100 rounded-lg">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Avaliações</dt>
                <dd className="text-2xl font-bold text-gray-900">{stats.totalEvaluations}</dd>
                <dd className="text-sm text-blue-600">+15 este mês</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 bg-red-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-red-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">Churn Rate</dt>
                <dd className="text-2xl font-bold text-gray-900">{stats.churnRate}%</dd>
                <dd className="text-sm text-red-600">+0.3% este mês</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Crescimento Mensal */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Crescimento Mensal</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="evaluations" stroke="#3b82f6" name="Avaliações" strokeWidth={2} />
              <Line type="monotone" dataKey="users" stroke="#10b981" name="Usuários" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Receita por Mês */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Receita Mensal</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`R$ ${value}`, 'Receita']} />
              <Bar dataKey="revenue" fill="#3b82f6" name="Receita" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tipos de Imóveis e Atividade de Usuários */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distribuição por Tipo de Imóvel */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tipos de Imóveis Avaliados</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={propertyTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {propertyTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Atividade de Usuários */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Status dos Usuários</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={userActivity}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {userActivity.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tabela de Usuários Recentes */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Usuários Recentes</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Usuário
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Plano
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Data de Cadastro
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avaliações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {[
                { name: 'João Silva', email: 'joao@example.com', plan: 'Premium', status: 'Ativo', date: '15/11/2024', evaluations: 8 },
                { name: 'Maria Santos', email: 'maria@example.com', plan: 'Básico', status: 'Ativo', date: '14/11/2024', evaluations: 3 },
                { name: 'Pedro Oliveira', email: 'pedro@example.com', plan: 'Pro', status: 'Ativo', date: '13/11/2024', evaluations: 12 },
                { name: 'Ana Costa', email: 'ana@example.com', plan: 'Premium', status: 'Inativo', date: '10/11/2024', evaluations: 0 },
                { name: 'Carlos Lima', email: 'carlos@example.com', plan: 'Básico', status: 'Ativo', date: '08/11/2024', evaluations: 5 },
              ].map((user, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-600">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      user.plan === 'Premium' ? 'bg-purple-100 text-purple-800' :
                      user.plan === 'Pro' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {user.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      user.status === 'Ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.evaluations}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cards de Informações Adicionais */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <MapPin className="w-8 h-8 text-blue-600" />
            <div className="ml-4">
              <h4 className="text-lg font-semibold text-gray-900">Top Localização</h4>
              <p className="text-gray-600">São Paulo, SP</p>
              <p className="text-sm text-gray-500">45 avaliações</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <Building className="w-8 h-8 text-green-600" />
            <div className="ml-4">
              <h4 className="text-lg font-semibold text-gray-900">Tipo Popular</h4>
              <p className="text-gray-600">Apartamentos</p>
              <p className="text-sm text-gray-500">60% das avaliações</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <Calendar className="w-8 h-8 text-purple-600" />
            <div className="ml-4">
              <h4 className="text-lg font-semibold text-gray-900">Dia Mais Ativo</h4>
              <p className="text-gray-600">Terças-feiras</p>
              <p className="text-sm text-gray-500">18% das avaliações</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
