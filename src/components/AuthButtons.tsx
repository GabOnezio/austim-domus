import React from 'react';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { useMsal } from '@azure/msal-react';
import { loginRequest } from '@/utils/authConfig';
import { useAuthStore } from '@/stores/auth';
import { AuthService } from '@/services/auth';
import { Microsoft } from '@/components/Icons';

const GOOGLE_CLIENT_ID = '214278507356-57gs9vihcp8cig159csrats3sauhbo82.apps.googleusercontent.com';

export const AuthButtons: React.FC = () => {
  const { instance } = useMsal();
  const { login } = useAuthStore();
  const authService = AuthService.getInstance();
  const isMicrosoftLoginSupported =
    typeof window !== 'undefined' &&
    typeof window.crypto !== 'undefined' &&
    typeof window.crypto.subtle !== 'undefined' &&
    (window.isSecureContext ?? false);

  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      const user = await authService.loginWithGoogle(credentialResponse);
      login(user);
    } catch (error) {
      console.error('Erro no login com Google:', error);
    }
  };

  const handleMicrosoftLogin = async () => {
    if (!isMicrosoftLoginSupported) {
      console.warn('Login com Microsoft requer HTTPS (window.crypto.subtle indisponível)');
      alert('Ative HTTPS (ou use `npm run dev -- --https`) para usar o login com Microsoft.');
      return;
    }

    try {
      const result = await instance.loginPopup(loginRequest);
      const user = await authService.loginWithMicrosoft(result.accessToken);
      login(user);
    } catch (error) {
      console.error('Erro no login com Microsoft:', error);
    }
  };

  return (
    <div className="space-y-4">
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={() => console.log('Erro no login com Google')}
          useOneTap
          theme="outline"
          size="large"
          text="signup_with"
          shape="rectangular"
          width="100%"
        />
      </GoogleOAuthProvider>

      <button
        onClick={handleMicrosoftLogin}
        disabled={!isMicrosoftLoginSupported}
        className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200"
      >
        <Microsoft className="w-5 h-5" />
        <span className="font-medium">Registrar-se com Microsoft</span>
      </button>

      {!isMicrosoftLoginSupported && (
        <p className="text-xs text-yellow-700 text-center">
          Para habilitar o login com Microsoft execute o app em um contexto HTTPS (window.crypto.subtle indisponível no navegador atual).
        </p>
      )}
    </div>
  );
};
