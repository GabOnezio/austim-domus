# Guia de Desenvolvimento - Avaliador PWA

## 🚀 Começando

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn
- Git

### Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd avalia-pwa
```

2. Execute o script de inicialização:
```bash
./initialize.sh
```

3. Configure suas variáveis de ambiente:
```bash
cp .env.example .env
# Edite .env com suas chaves de API
```

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

## 📁 Estrutura do Projeto

```
src/
├── components/     # Componentes React reutilizáveis
│   ├── AuthButtons.tsx
│   ├── Layout.tsx
│   ├── ValuationTree.tsx
│   └── Icons.tsx
├── pages/         # Páginas principais da aplicação
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   ├── Avaliacoes.tsx
│   ├── Analytics.tsx
│   └── Plans.tsx
├── stores/        # Estado global com Zustand
│   ├── auth.ts
│   └── valuation.ts
├── services/      # Serviços e integrações
│   ├── auth.ts
│   ├── valuation.ts
│   └── api.example.ts
├── types/         # Tipos TypeScript
│   └── index.ts
├── utils/         # Utilitários e configurações
│   └── authConfig.ts
├── hooks/         # Custom hooks
└── main.tsx       # Ponto de entrada
```

## 🛠️ Desenvolvimento

### Scripts Disponíveis

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Linting
npm run lint
```

### Componentes Principais

#### ValuationTree
Componente principal para gestão de cenários de avaliação:
- Exibe árvore de versões
- Permite criar novos cenários
- Suporta múltiplos métodos avaliativos
- Interface de timeline visual

#### AuthButtons
Componente de autenticação social:
- Login com Google (OAuth2)
- Login com Microsoft (Azure AD)
- Interface responsiva

#### Layout
Layout principal da aplicação:
- Sidebar navegável
- Header com informações do usuário
- Responsivo para mobile

### Métodos Avaliativos

1. **Comparativo**: Análise baseada em imóveis similares
2. **Custo**: Valor de reposição depreciado
3. **Renda**: Capitalização de renda potencial

### State Management

Usando Zustand para gerenciamento de estado:

```typescript
// Auth Store
const { user, login, logout } = useAuthStore();

// Valuation Store  
const { properties, scenarios, addProperty } = useValuationStore();
```

## 🔐 Autenticação

### OAuth Providers
- **Google**: Usando @react-oauth/google
- **Microsoft**: Usando @azure/msal-react

### Admin Access
Apenas o email `eng.marcelo@cwbcivil.com.br` tem acesso à página `/analytics`.

### Proteção de Rotas
Rotas protegidas no componente App.tsx:
```typescript
if (isAdminRoute && (!isAuthenticated || !isAdmin)) {
  return <Navigate to="/dashboard" replace />;
}
```

## 📱 PWA Features

### Manifest
- Nome e descrição da aplicação
- Ícones para diferentes tamanhos
- Cores de tema
- Configurações de display

### Service Worker
- Gerado automaticamente pelo Vite PWA Plugin
- Cache de assets
- Funcionamento offline
- Atualização em background

## 🎨 Estilização

### Tailwind CSS
- Configuração customizada em `tailwind.config.js`
- Cores primárias e secundárias definidas
- Animações customizadas
- Variáveis de espaçamento

### Componentes Estilizados
Exemplo de componente estilizado:
```tsx
<button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200">
  <Plus className="w-4 h-4" />
  Novo Cenário
</button>
```

## 🧪 Testes

### Estrutura de Testes
- Unit tests: `*.test.ts`
- Integration tests: `*.spec.ts`
- Test utils: `test-utils.tsx`

### Executando Testes
```bash
# Testes unitários
npm test

# Testes com coverage
npm run test:coverage

# Testes em modo watch
npm run test:watch
```

## 📊 Analytics

### Métricas Trackeadas
- Número de avaliações criadas
- Tempo médio de conclusão
- Taxa de churn
- Receita mensal
- Crescimento de usuários

### Dashboard Admin
Acesso exclusivo para administradores:
- Visualização de todas as métricas
- Gráficos interativos
- Tabela de usuários
- Exportação de relatórios

## 🔧 Configuração de API

### Google OAuth
1. Acesse Google Cloud Console
2. Crie um projeto novo
3. Habilite Google+ API
4. Configure OAuth 2.0 credentials
5. Adicione `http://localhost:5173` aos URIs redirecionados

### Microsoft Azure AD
1. Acesse Azure Portal
2. Registre um novo aplicativo
3. Configure redirect URIs
4. Copie Client ID para .env

### Stripe (Futuro)
1. Crie conta no Stripe
2. Configure produtos e preços
3. Implemente webhook para eventos
4. Configure rotas de pagamento

## 🚀 Deploy

### Vercel (Recomendado)
1. Conecte repositório ao Vercel
2. Configure variáveis de ambiente
3. Deploy automático em push

### Netlify
1. Conecte repositório ao Netlify
2. Configure build settings
3. Configure environment variables

### Servidor Próprio
```bash
npm run build
# Deploy conteúdo da pasta dist/
```

## 📚 Recursos Úteis

### Documentação
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)

### Bibliotecas
- [Zustand](https://docs.pmnd.rs/zustand)
- [React Router](https://reactrouter.com)
- [React Query](https://tanstack.com/query/latest)

### PWA
- [PWA Checklist](https://web.dev/pwa-checklist/)
- [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

## 🤝 Contribuindo

1. Faça fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a licença MIT - veja o arquivo LICENSE para detalhes.

---

**Happy coding!** 🎉