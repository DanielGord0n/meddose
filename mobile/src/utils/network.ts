import NetInfo from '@react-native-community/netinfo';

export const networkUtils = {
  async isConnected(): Promise<boolean> {
    const netInfo = await NetInfo.fetch();
    return netInfo.isConnected ?? false;
  },

  async checkConnection(): Promise<void> {
    const isConnected = await this.isConnected();
    if (!isConnected) {
      throw new Error('No internet connection. Please check your network settings.');
    }
  }
};

export const withNetworkCheck = async <T>(operation: () => Promise<T>): Promise<T> => {
  await networkUtils.checkConnection();
  return operation();
};
