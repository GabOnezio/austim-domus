# Avaliador PWA - Aplicativo de Avaliação de Imóveis

Aplicativo Progressivo Web (PWA) completo para avaliação profissional de imóveis, desenvolvido com React, TypeScript e Vite.

## 🚀 Tecnologias Utilizadas

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite com SWC
- **Estilização**: Tailwind CSS
- **PWA**: Vite PWA Plugin
- **Autenticação**: OAuth2 (Google + Microsoft)
- **State Management**: Zustand
- **Gráficos**: Recharts
- **Mapas**: Leaflet
- **Pagamentos**: Stripe (integração futura)

## 📋 Funcionalidades

### ✅ Implementadas
- [x] Sistema de autenticação com OAuth (Google/Microsoft)
- [x] Login administrativo especial
- [x] Dashboard com estatísticas
- [x] Busca inteligente de imóveis com IA
- [x] Sistema de árvore de cenários de avaliação
- [x] Métodos avaliativos (Comparativo, Custo, Renda)
- [x] Interface responsiva e moderna
- [x] PWA com Service Worker
- [x] Analytics administrativo completo

### 🚧 Em Desenvolvimento
- [ ] Sistema de planos e assinaturas
- [ ] Integração com pagamentos (Stripe)
- [ ] CMS para gerenciamento de planos
- [ ] Exportação de laudos em PDF
- [ ] Integração com APIs de mercado imobiliário

## 🏗️ Arquitetura

### Estrutura de Pastas
```
src/
├── components/     # Componentes reutilizáveis
├── pages/         # Páginas principais
├── stores/        # Estado global (Zustand)
├── services/      # Serviços e APIs
├── types/         # Tipos TypeScript
├── utils/         # Utilitários e configurações
└── hooks/         # Custom hooks
```

### Métodos Avaliativos Implementados

1. **Método Comparativo de Mercado**
   - Comparação com imóveis similares
   - Ajustes por características
   - Análise de mercado local

2. **Método de Custo**
   - Valor do terreno + custo de construção
   - Depreciação física, funcional e externa
   - Ideal para imóveis únicos

3. **Método de Renda**
   - Capitalização de renda potencial
   - Fluxo de caixa descontado
   - Ideal para imóveis comerciais

## 🎯 Como Usar

### Credenciais de Admin
- **Email**: `eng.marcelo@cwbcivil.com.br`
- **Senha**: `Cwb7410@`

### Instalação

1. Clone o repositório
2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure as variáveis de ambiente:
   ```bash
   VITE_GOOGLE_CLIENT_ID=your-google-client-id
   VITE_MICROSOFT_CLIENT_ID=your-microsoft-client-id
   VITE_STRIPE_PUBLIC_KEY=your-stripe-public-key
   ```

4. Execute o projeto:
   ```bash
   npm run dev
   ```

### Build para Produção

```bash
npm run build
```

O aplicativo será gerado na pasta `dist/` pronto para deploy.

## 📱 Funcionalidades PWA

- **Instalação**: Pode ser instalado como app nativo
- **Offline**: Funciona sem conexão com internet
- **Push Notifications**: Suporte para notificações (implementação futura)
- **Atualização**: Atualização automática em background
- **Performance**: Carregamento rápido e otimizado

## 🔐 Segurança

- Autenticação via OAuth2
- Proteção de rotas administrativas
- Validação de dados no frontend
- Armazenamento seguro de tokens

## 📊 Analytics

O dashboard administrativo inclui:
- Estatísticas de uso
- Gráficos de crescimento
- Análise de receita
- Distribuição por tipo de imóvel
- Atividade de usuários

## 🎨 Design

- Interface moderna e limpa
- Design responsivo
- Animações suaves
- Cores acessíveis
- Tipografia otimizada

## 🔧 Próximos Passos

1. **Integração Backend**: Desenvolver API REST
2. **Banco de Dados**: PostgreSQL ou Firebase
3. **Pagamentos**: Integração completa com Stripe
4. **Laudos PDF**: Geração automática de laudos
5. **APIs de Mercado**: Integração com portais imobiliários
6. **Machine Learning**: Previsões de valor e tendências

## 📄 Licença

Este projeto está licenciado sob a MIT License.

## 🤝 Contribuições

Contribuições são bem-vindas! Por favor, abra uma issue ou pull request.

---

Desenvolvido com ❤️ para a comunidade imobiliária