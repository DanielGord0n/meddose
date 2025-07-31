// API utilities for authentication
// iOS Simulator: Use localhost or 127.0.0.1
// Android Emulator: Use 10.0.2.2:YOUR_PORT_NUMBER (e.g., 5000)
// Physical Device: Use your local IP (192.168.x.x)
const API_BASE_URL = 'http://localhost:3001/api';      

export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  biologicalSex: string;
  birthYear: string;
  weight: string;
  weightUnit: 'kg' | 'lbs';
  height: string;
  heightUnit: 'cm' | 'ft';
  medicalConditions: string[];
  medications: string[];
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
  message?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface InitialSignUpRequest {
  email: string;
  password: string;
}

export interface SignUpRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  biologicalSex: string;
  birthYear: string;
  weight: string;
  weightUnit: 'kg' | 'lbs';
  height: string;
  heightUnit: 'cm' | 'ft';
  medicalConditions: string[];
  medications: string[];
}

class AuthAPI {
  async verifySignup(email: string, code: string): Promise<{ success: boolean; message?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/verify-signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, code }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Verification failed');
      }
      return data;
    } catch (error) {
      console.error('Verify signup API error:', error);
      throw error;
    }
  }

  async resendVerificationCode(email: string): Promise<{ success: boolean; message?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/resend-verification-code`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to resend verification code');
      }
      return data;
    } catch (error) {
      console.error('Resend verification code API error:', error);
      throw error;
    }
  }

  async initialSignUp(userData: InitialSignUpRequest): Promise<{ success: boolean; message?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Initial sign up failed');
      }

      return data;
    } catch (error) {
      console.error('Initial sign up API error:', error);
      throw error;
    }
  }

  async login(credentials: LoginRequest): Promise<AuthResponse> {
    try {
      // Add a 10 second timeout to the fetch
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      let response;
      try {
        response = await fetch(`${API_BASE_URL}/auth/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(credentials),
          signal: controller.signal,
        });
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') {
          throw new Error('Request timed out. Please check your internet connection.');
        }
        throw err;
      } finally {
        clearTimeout(timeout);
      }
      let data;
      try {
        data = await response.json();
      } catch (jsonErr) {
        // If response is not JSON, try to get text
        const text = await response.text();
        throw new Error(`Unexpected response: ${text}`);
      }
      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }
      return data;
    } catch (error) {
      console.error('Login API error:', error);
      throw error;
    }
  }

  async requestPasswordReset(email: string): Promise<{ success: boolean; message?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/request-password-reset`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to send reset code');
      }
      return data;
    } catch (error) {
      console.error('Request password reset API error:', error);
      throw error;
    }
  }

  async resetPassword(email: string, code: string, newPassword: string): Promise<{ success: boolean; message?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, code, newPassword }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to reset password');
      }
      return data;
    } catch (error) {
      console.error('Reset password API error:', error);
      throw error;
    }
  }

  async signUp(userData: SignUpRequest): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      let data;
      try {
        data = await response.json();
      } catch (jsonError) {
        console.error('Sign up API response not JSON:', jsonError);
        data = null;
      }

      if (!response.ok) {
        console.error('Sign up API response:', response.status, data);
        throw new Error((data && data.message) || 'Sign up failed');
      }

      return data;
    } catch (error) {
      console.error('Sign up API error:', error);
      throw error;
    }
  }

  async deleteAccount(token: string): Promise<{ success: boolean; message: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/user/profile`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Account deletion failed');
      }
      return data;
    } catch (error) {
      console.error('Delete account API error:', error);
      throw error;
    }
  }

  async verifyToken(token: string): Promise<{ valid: boolean; user?: User }> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/verify`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        return { valid: false };
      }

      return { valid: true, user: data.user };
    } catch (error) {
      console.error('Token verification error:', error);
      return { valid: false };
    }
  }

  async updateProfile(token: string, profileData: Partial<User>): Promise<{ user: User; message: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/user/profile`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profileData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Profile update failed');
      }

      return data;
    } catch (error) {
      console.error('Profile update API error:', error);
      throw error;
    }
  }
}

export const authAPI = new AuthAPI();
