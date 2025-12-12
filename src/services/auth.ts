import { CredentialResponse } from '@react-oauth/google';
import { User } from '@/types';

export class AuthService {
  private static instance: AuthService;
  
  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  async loginWithGoogle(credentialResponse: CredentialResponse): Promise<User> {
    // Simular autenticação com Google
    const clientId = credentialResponse.clientId ?? 'anonymous';
    const user: User = {
      id: `google_${clientId}`,
      email: 'user@example.com', // Normalmente viria do Google
      name: 'Usuário Google',
      avatar: 'https://via.placeholder.com/150',
      role: 'user',
      createdAt: new Date(),
    };
    
    return user;
  }

  async loginWithMicrosoft(accessToken: string): Promise<User> {
    // Simular autenticação com Microsoft
    const tokenSignature = accessToken.slice(0, 8) || Date.now().toString();
    const user: User = {
      id: `microsoft_${tokenSignature}`,
      email: 'user@example.com',
      name: 'Usuário Microsoft',
      avatar: 'https://via.placeholder.com/150',
      role: 'user',
      createdAt: new Date(),
    };
    
    return user;
  }

  async adminLogin(email: string, password: string): Promise<User | null> {
    // Verificar credenciais do admin
    if (email === 'eng.marcelo@cwbcivil.com.br' && password === 'Cwb7410@') {
      const adminUser: User = {
        id: 'admin_001',
        email: email,
        name: 'Administrador',
        role: 'admin',
        createdAt: new Date(),
      };
      return adminUser;
    }
    return null;
  }

  logout(): void {
    // Limpar tokens e dados de sessão
    localStorage.removeItem('auth-storage');
  }
}
