import { API_URL } from '@/common/constants/apiUrl';
import { AuthResponse, LoginPayload, RegisterPayload } from '@/types/auth';
import defaultAxios from './axiosService';

const authService = {
  login: (payload: LoginPayload) => defaultAxios.post<AuthResponse>(API_URL.auth.accountLogin, payload),

  register: (payload: RegisterPayload) => defaultAxios.post(API_URL.auth.accountRegister, payload),

  logout: async () => {
    try {
      await defaultAxios.post(API_URL.auth.accountLogout);
    } catch {
      // best-effort — proceed to clear local state regardless
    }
    localStorage.removeItem('access_token');
    window.location.href = '/login';
  },
};

export default authService;
