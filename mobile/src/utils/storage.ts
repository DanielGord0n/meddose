// Simple in-memory storage for demonstration
// In a real app, you'd want to use AsyncStorage or similar
let tokenStorage: string | null = null;
let userDataStorage: any = null;

export const storage = {
  // Token storage
  async setToken(token: string): Promise<void> {
    try {
      tokenStorage = token;
    } catch (error) {
      console.error('Error storing token:', error);
    }
  },

  async getToken(): Promise<string | null> {
    try {
      return tokenStorage;
    } catch (error) {
      console.error('Error retrieving token:', error);
      return null;
    }
  },

  async removeToken(): Promise<void> {
    try {
      tokenStorage = null;
    } catch (error) {
      console.error('Error removing token:', error);
    }
  },

  // User data storage
  async setUserData(userData: any): Promise<void> {
    try {
      userDataStorage = userData;
    } catch (error) {
      console.error('Error storing user data:', error);
    }
  },

  async getUserData(): Promise<any | null> {
    try {
      return userDataStorage;
    } catch (error) {
      console.error('Error retrieving user data:', error);
      return null;
    }
  },

  async removeUserData(): Promise<void> {
    try {
      userDataStorage = null;
    } catch (error) {
      console.error('Error removing user data:', error);
    }
  },

  // Clear all stored data
  async clearAll(): Promise<void> {
    try {
      tokenStorage = null;
      userDataStorage = null;
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  },
};
