# Guia de Uso e Execução Segura

Este guia mostra como iniciar o Avaliador PWA em HTTPS e como usar o app tanto como cliente quanto como administrador.

---

## 1. Preparando o servidor em HTTPS

1. **Instale o mkcert** e gere certificados locais (veja o passo a passo detalhado em `docs/HTTPS_SETUP.md`).

2. **Confirme que `localhost.pem` e `localhost-key.pem` estão na raiz** do projeto.

3. **Verifique o `vite.config.ts`** – ele já aponta `server.https` para esses arquivos:
   ```ts
   server: {
     port: 5174,
     host: 'localhost',
     https: {
       key: fs.readFileSync('./localhost-key.pem'),
       cert: fs.readFileSync('./localhost.pem'),
     },
   },
   ```

4. **Execute o app**:
   ```bash
   npm install          # primeira execução
   npm run dev -- --host localhost
   ```

5. Abra `https://localhost:5174` no navegador. Se o certificado for autoassinado, clique em “Avançado → Prosseguir”.

---

## 2. Fluxo do usuário (cliente)

1. **Login / Registro**
   - Clique em “Registrar-se com Google” ou “Registrar-se com Microsoft”.
   - Se optar por Microsoft, garanta que o app esteja em HTTPS (passo 1).
   - Após o login, você cai no `/dashboard`.

2. **Dashboard**
   - Cards mostram estatísticas gerais.
   - Use “Nova Avaliação” para abrir `/avaliacoes`.

3. **Página /avaliacoes**
   - Lista seus imóveis à esquerda.
   - Clique em “Novo Imóvel” para cadastrar (tipo, endereço, área, etc.).
   - Ao selecionar um imóvel, a área direita mostra detalhes e a **Árvore de Cenários**:
     - “Novo Cenário” cria um cenário (comparativo/custo/renda).
     - É possível duplicar cenários, acompanhar versões, status e valores.
   - A árvore segue o modelo de versões: cada cenário guarda método, valor final, confiança e histórico.

4. **Busca Inteligente**
   - No `/dashboard`, abra “Nova Busca”.
   - Informe localização e raio em km; o serviço de IA/API retorna imóveis, que podem ser adicionados ao seu portfólio.

5. **Planos**
   - Em `/plans` veja as ofertas (Básico, Pro, Enterprise). No MVP os botões exibem um aviso; no futuro conectarão Stripe/PayPal/Pix.

---

## 3. Fluxo do administrador

1. **Login como administrador**
   - Use o fluxo de login normal com as credenciais:
     - Email: `eng.marcelo@cwbcivil.com.br`
     - Senha: `Cwb7410@`
   - Apenas este usuário visualiza rotas sensíveis e a opção “Analytics” na sidebar.

2. **Página /analytics (CMS)**
   - O admin vê métricas globais: usuários totais, receita mensal, avaliações, churn, gráficos (linha, barras, pizza).
   - Pode utilizar filtros, exportar relatórios e acompanhar composições de planos/assinantes.

3. **Gestão de planos/pagamentos (roadmap)**
   - Ativar edição de planos: nome, descrição, preço, banner, métodos (Stripe, PayPal, Pix).
   - Conectar APIs de pagamento para atualizar `Plan`/`Subscription` no banco.

4. **Configurações futuras**
   - CMS poderá expor formulários para configurar integrações (Google Maps, APIs de mercado, chaves Stripe).
   - Logs de versões/relatórios podem ser exportados como PDF com hash para auditoria.

---

## 4. Dicas rápidas

- Rode sempre em HTTPS para liberar o botão Microsoft e testar a experiência real de produção.
- Se o Google OAuth reclamar de `origin_mismatch`, adicione `https://localhost:5174` nas “Authorized JavaScript origins / redirect URIs”.
- Para testar propriedades e cenários rapidamente, use os dados mockados do `ValuationService` – a UI já filtra pelo raio selecionado.
- Admins podem alternar entre `/dashboard`, `/avaliacoes` e `/analytics` para validar todo o fluxo do CMS.

Pronto! Com essas instruções você consegue subir o projeto em HTTPS e navegar tanto como usuário final quanto como administrador.
