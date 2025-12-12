// PWA Main Application
class AvaliadorPWA {
    constructor() {
        this.init();
    }

    init() {
        this.registerServiceWorker();
        this.setupPWA();
        this.createApp();
    }

    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(registration => {
                        console.log('SW registered: ', registration);
                    })
                    .catch(registrationError => {
                        console.log('SW registration failed: ', registrationError);
                    });
            });
        }
    }

    setupPWA() {
        // Configurar PWA features
        this.setupInstallPrompt();
        this.setupOfflineDetection();
    }

    setupInstallPrompt() {
        let deferredPrompt;
        
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            this.showInstallButton();
        });

        window.addEventListener('appinstalled', () => {
            console.log('PWA was installed');
        });
    }

    setupOfflineDetection() {
        window.addEventListener('online', () => {
            this.showNotification('Conexão restaurada!', 'success');
        });

        window.addEventListener('offline', () => {
            this.showNotification('Modo offline ativado', 'warning');
        });
    }

    createApp() {
        // Criar interface principal do PWA
        const app = document.getElementById('app');
        if (app) {
            app.innerHTML = this.getAppHTML();
            this.attachEventListeners();
        }
    }

    getAppHTML() {
        return `
            <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
                <!-- Header -->
                <header class="bg-white shadow-sm border-b border-gray-200">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div class="flex items-center justify-between h-16">
                            <div class="flex items-center">
                                <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                                    <span class="text-white font-bold text-sm">A</span>
                                </div>
                                <h1 class="text-xl font-bold text-gray-900">Avaliador PWA</h1>
                            </div>
                            <div class="flex items-center space-x-4">
                                <button id="installBtn" class="hidden px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                                    Instalar App
                                </button>
                                <button id="loginBtn" class="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                                    Login
                                </button>
                            </div>
                        </div>
                    </div>
                </header>

                <!-- Main Content -->
                <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <!-- Hero Section -->
                    <div class="text-center mb-12">
                        <div class="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg class="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                            </svg>
                        </div>
                        <h2 class="text-4xl font-bold text-gray-900 mb-4">Avaliação Profissional de Imóveis</h2>
                        <p class="text-xl text-gray-600 mb-8">Utilize métodos avançados de avaliação com IA e análise de mercado</p>
                        
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                            <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                                <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                                    <svg class="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                    </svg>
                                </div>
                                <h3 class="text-lg font-semibold text-gray-900 mb-2">Métodos Avançados</h3>
                                <p class="text-gray-600">Comparativo, custo e renda com precisão profissional</p>
                            </div>
                            
                            <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                                <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                                    <svg class="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                                    </svg>
                                </div>
                                <h3 class="text-lg font-semibold text-gray-900 mb-2">Busca Inteligente</h3>
                                <p class="text-gray-600">Encontre imóveis com IA e análise de mercado</p>
                            </div>
                            
                            <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                                <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                                    <svg class="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                                    </svg>
                                </div>
                                <h3 class="text-lg font-semibold text-gray-900 mb-2">Árvore de Cenários</h3>
                                <p class="text-gray-600">Gerencie múltiplas versões de avaliação</p>
                            </div>
                        </div>
                        
                        <div class="flex flex-col sm:flex-row gap-4 justify-center">
                            <button id="startEvaluation" class="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                                Começar Avaliação
                            </button>
                            <button id="viewDemo" class="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold">
                                Ver Demonstração
                            </button>
                        </div>
                    </div>

                    <!-- Features Grid -->
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
                            <div class="text-3xl mb-4">🏠</div>
                            <h4 class="font-semibold text-gray-900 mb-2">Todos Tipos</h4>
                            <p class="text-sm text-gray-600">Apartamentos, casas, comercial, terrenos</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
                            <div class="text-3xl mb-4">📱</div>
                            <h4 class="font-semibold text-gray-900 mb-2">PWA Completo</h4>
                            <p class="text-sm text-gray-600">Funciona offline e pode ser instalado</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
                            <div class="text-3xl mb-4">📊</div>
                            <h4 class="font-semibold text-gray-900 mb-2">Analytics</h4>
                            <p class="text-sm text-gray-600">Dashboard completo para administradores</p>
                        </div>
                        
                        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
                            <div class="text-3xl mb-4">🔒</div>
                            <h4 class="font-semibold text-gray-900 mb-2">Segurança</h4>
                            <p class="text-sm text-gray-600">Autenticação OAuth2 e proteção de dados</p>
                        </div>
                    </div>
                </main>

                <!-- Footer -->
                <footer class="bg-white border-t border-gray-200 mt-16">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div class="text-center">
                            <p class="text-gray-600">&copy; 2024 Avaliador PWA. Desenvolvido para a comunidade imobiliária.</p>
                        </div>
                    </div>
                </footer>
            </div>
        `;
    }

    attachEventListeners() {
        // Install button
        const installBtn = document.getElementById('installBtn');
        if (installBtn) {
            installBtn.addEventListener('click', () => this.handleInstall());
        }

        // Login button
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.addEventListener('click', () => this.handleLogin());
        }

        // Start evaluation
        const startEvaluation = document.getElementById('startEvaluation');
        if (startEvaluation) {
            startEvaluation.addEventListener('click', () => this.handleStartEvaluation());
        }

        // View demo
        const viewDemo = document.getElementById('viewDemo');
        if (viewDemo) {
            viewDemo.addEventListener('click', () => this.handleViewDemo());
        }
    }

    handleInstall() {
        // Mostrar prompt de instalação do PWA
        if (window.deferredPrompt) {
            window.deferredPrompt.prompt();
            window.deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') {
                    console.log('User accepted the install prompt');
                }
                window.deferredPrompt = null;
            });
        }
    }

    handleLogin() {
        // Redirecionar para página de login
        window.location.href = 'index.html';
    }

    handleStartEvaluation() {
        // Iniciar processo de avaliação
        this.showNotification('Funcionalidade em desenvolvimento!', 'info');
    }

    handleViewDemo() {
        // Mostrar demonstração
        this.showNotification('Demonstração em breve!', 'info');
    }

    showInstallButton() {
        const installBtn = document.getElementById('installBtn');
        if (installBtn) {
            installBtn.classList.remove('hidden');
        }
    }

    showNotification(message, type = 'info') {
        // Criar notificação simples
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white z-50 ${
            type === 'success' ? 'bg-green-500' :
            type === 'warning' ? 'bg-yellow-500' :
            type === 'error' ? 'bg-red-500' :
            'bg-blue-500'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Inicializar aplicativo quando DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new AvaliadorPWA();
});

// Capturar evento de instalação do PWA
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
});