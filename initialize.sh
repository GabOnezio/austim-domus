#!/bin/bash

echo "🚀 Inicializando Avaliador PWA..."

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado. Por favor, instale o Node.js antes de continuar."
    exit 1
fi

# Verificar se npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm não está instalado. Por favor, instale o npm antes de continuar."
    exit 1
fi

# Instalar dependências
echo "📦 Instalando dependências..."
npm install

# Criar arquivo .env se não existir
if [ ! -f ".env" ]; then
    echo "📝 Criando arquivo .env..."
    cp .env.example .env
    echo "⚠️  Por favor, configure suas chaves de API no arquivo .env"
fi

# Criar diretório para ícones do PWA se não existir
if [ ! -d "public" ]; then
    mkdir -p public
fi

# Gerar ícones básicos do PWA (se ImageMagick estiver instalado)
if command -v convert &> /dev/null; then
    echo "🎨 Gerando ícones do PWA..."
    # Criar um ícone simples
    convert -size 512x512 xc:#1e40af -fill white -gravity center -pointsize 48 -annotate +0+0 "AV" public/icon-512.png
    convert -size 192x192 xc:#1e40af -fill white -gravity center -pointsize 24 -annotate +0+0 "AV" public/icon-192.png
else
    echo "⚠️  ImageMagick não encontrado. Ícones do PWA não foram gerados."
    echo "   Você pode usar o favicon padrão ou criar seus próprios ícones."
fi

echo "✅ Instalação concluída!"
echo ""
echo "🎯 Para iniciar o desenvolvimento:"
echo "   npm run dev"
echo ""
echo "📱 Para build de produção:"
echo "   npm run build"
echo ""
echo "🔐 Credenciais de admin (para testes):"
echo "   Email: eng.marcelo@cwbcivil.com.br"
echo "   Senha: Cwb7410@"
echo ""
echo "🌐 O aplicativo estará disponível em: http://localhost:5173"