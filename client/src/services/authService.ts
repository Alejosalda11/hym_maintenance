import api from './api';

interface LoginResponse {
  success: boolean;
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
  message?: string;
}

interface RegisterResponse {
  success: boolean;
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
  message?: string;
}

interface UserResponse {
  success: boolean;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
}

export const authService = {
  async login(email: string, password: string): Promise<LoginResponse> {
    try {
      console.log('🔐 authService.login - Sending request to:', '/auth/login');
      console.log('📧 Email:', email);
      
      const response = await api.post<LoginResponse>('/auth/login', {
        email,
        password,
      });

      console.log('✅ authService.login - Response received:', {
        success: response.data.success,
        hasToken: !!response.data.token,
        hasUser: !!response.data.user,
        user: response.data.user,
      });

      if (response.data.token) {
        // Set the token for future requests
        api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        console.log('🔑 Token set in API headers');
      }

      return response.data;
    } catch (error: any) {
      console.error('❌ authService.login - Error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      throw error;
    }
  },

  async register(
    name: string,
    email: string,
    password: string,
    phone?: string
  ): Promise<RegisterResponse> {
    try {
      const userData = {
        name,
        email,
        password,
        phone,
      };

      console.log('📝 authService.register - Sending request to:', '/auth/register');
      console.log('👤 User data:', {
        name,
        email,
        phone,
        hasPassword: !!password,
        passwordLength: password?.length
      });
      
      const response = await api.post<RegisterResponse>('/auth/register', userData);

      console.log('✅ authService.register - Response received:', {
        success: response.data.success,
        hasToken: !!response.data.token,
        hasUser: !!response.data.user,
        user: response.data.user,
      });

      if (response.data.token) {
        // Set the token for future requests
        api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        console.log('🔑 Token set in API headers');
      }

      return response.data;
    } catch (error: any) {
      console.error('❌ authService.register - Error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      throw error;
    }
  },

  async getCurrentUser(): Promise<UserResponse> {
    try {
      console.log('👤 authService.getCurrentUser - Fetching current user');
      
      const response = await api.get<UserResponse>('/auth/me');

      console.log('✅ authService.getCurrentUser - User data received:', response.data.user);

      return response.data;
    } catch (error: any) {
      console.error('❌ authService.getCurrentUser - Error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      throw error;
    }
  },

  logout() {
    console.log('🚪 authService.logout - Removing token from headers');
    delete api.defaults.headers.common['Authorization'];
  },
};