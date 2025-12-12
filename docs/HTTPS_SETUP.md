# Servindo o Avaliador PWA em HTTPS localmente

Para que o login com Microsoft funcione, o app precisa rodar em um **contexto seguro (HTTPS)**. Siga os passos abaixo para subir o Vite em `https://localhost:5174`.

## 1. Instale o mkcert e gere certificados locais

mkcert é a forma mais simples de criar certificados TLS confiáveis para `localhost`.

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install mkcert libnss3-tools

# macOS (Homebrew)
brew install mkcert nss

# Windows (PowerShell, com Chocolatey)
choco install mkcert
```

Depois de instalar:

```bash
mkcert -install                       # registra a CA local no sistema
mkcert localhost 127.0.0.1 ::1        # gera localhost.pem e localhost-key.pem
```

Isso cria os arquivos `localhost.pem` (certificado) e `localhost-key.pem` (chave) na pasta atual. Mova-os para a raiz do projeto (junto do `vite.config.ts`), ou ajuste os caminhos no passo seguinte.

## 2. Configure o `vite.config.ts`

O Vite precisa saber qual certificado usar. Edite o arquivo `vite.config.ts` adicionando a importação do `fs` e apontando `server.https` para os arquivos gerados:

```ts
import fs from 'fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // restante da config...
  server: {
    port: 5174,
    host: 'localhost',
    https: {
      key: fs.readFileSync('./localhost-key.pem'),
      cert: fs.readFileSync('./localhost.pem'),
    },
  },
});
```

## 3. Inicie o dev server

Com os certificados configurados, basta iniciar o Vite normalmente:

```bash
npm install      # apenas da primeira vez
npm run dev -- --host localhost
```

O terminal mostrará algo como:

```
➜  Local:   https://localhost:5174/
```

Abra o navegador nessa URL (exatamente `https://localhost:5174`). Se aparecer um aviso de “conexão não segura”, clique em “Avançado → Prosseguir”; é esperado em certificados autoassinados.

## 4. (Opcional) usar HTTPS apenas via CLI

Se preferir um modo rápido sem alterar o `vite.config.ts`, você pode iniciar o Vite direto em HTTPS:

```bash
npm run dev -- --https --host localhost --port 5174
```

Esse comando gera certificados temporários — o navegador pode alertar sobre certificado inválido. Avance no aviso e o app abrirá normalmente.

---

Após seguir esses passos, `window.crypto.subtle` fica disponível e o botão “Registrar-se com Microsoft” funciona corretamente, assim como quaisquer outras features que exijam contexto seguro.
