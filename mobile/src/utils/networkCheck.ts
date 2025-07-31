import NetInfo from '@react-native-community/netinfo';

export const checkServerConnection = async () => {
  try {
    // First check if we have internet connectivity
    const netInfo = await NetInfo.fetch();
    console.log('Network Info:', {
      type: netInfo.type,
      isConnected: netInfo.isConnected,
      isInternetReachable: netInfo.isInternetReachable,
      details: netInfo.details
    });

    if (!netInfo.isConnected) {
      throw new Error('No internet connection');
    }

    // Then try to reach our server
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    try {
      const response = await fetch('http://localhost:3001/api/health', {
        method: 'GET',
        signal: controller.signal,
      });
      
      clearTimeout(timeout);
      
      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      const data = await response.text();
      console.log('Server health check response:', data);
      return true;
    } catch (error: any) {
      clearTimeout(timeout);
      if (error.name === 'AbortError') {
        throw new Error('Server connection timed out');
      }
      throw error;
    }
  } catch (error) {
    console.error('Server connection check failed:', error);
    throw error;
  }
};
