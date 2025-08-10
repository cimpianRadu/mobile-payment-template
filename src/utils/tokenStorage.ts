import * as SecureStore from "expo-secure-store";

export const tokenCache = {
  async getToken(key: string): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (err) {
      return null;
    }
  },
  async saveToken(key: string, value: string) {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (err) {
      // Handle error saving token
      console.error("Error saving token:", err);
    }
  },
  async deleteToken(key: string) {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (err) {
      console.error("Error deleting token:", err);
    }
  },
};

// User creation tracking
const USER_CREATED_PREFIX = "user_created_";

export const userCreationCache = {
  async isUserCreated(userId: string): Promise<boolean> {
    try {
      const result = await SecureStore.getItemAsync(USER_CREATED_PREFIX + userId);
      return result === "true";
    } catch (err) {
      console.error("Error checking user creation status:", err);
      return false;
    }
  },
  async markUserCreated(userId: string) {
    try {
      await SecureStore.setItemAsync(USER_CREATED_PREFIX + userId, "true");
    } catch (err) {
      console.error("Error marking user as created:", err);
    }
  },
  async clearUserCreated(userId: string) {
    try {
      await SecureStore.deleteItemAsync(USER_CREATED_PREFIX + userId);
    } catch (err) {
      console.error("Error clearing user creation status:", err);
    }
  },
};
