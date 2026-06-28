import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * ✅ PRE-BUILT: StorageService Utility Class
 *
 * This class wraps AsyncStorage operations with error handling.
 * DO NOT MODIFY - Use these methods in your TODO implementations.
 *
 * Available Methods:
 * - StorageService.save(key, value): Save data to storage
 * - StorageService.load(key): Load data from storage
 * - StorageService.remove(key): Delete data from storage
 *
 * All methods return Promises - remember to use await!
 */

class StorageService {
  /**
   * Save data to AsyncStorage
   * @param {string} key - Storage key
   * @param {any} value - Data to save (will be JSON stringified)
   * @returns {Promise<void>}
   */
  static async save(key, value) {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error(`Error saving to storage (${key}):`, error);
      throw error;
    }
  }

  /**
   * Load data from AsyncStorage
   * @param {string} key - Storage key
   * @returns {Promise<any|null>} Parsed data or null if not found
   */
  static async load(key) {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error(`Error loading from storage (${key}):`, error);
      throw error;
    }
  }

  /**
   * Remove data from AsyncStorage
   * @param {string} key - Storage key
   * @returns {Promise<void>}
   */
  static async remove(key) {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing from storage (${key}):`, error);
      throw error;
    }
  }

  /**
   * Clear all data from AsyncStorage (use with caution!)
   * @returns {Promise<void>}
   */
  static async clear() {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw error;
    }
  }

  /**
   * Get all storage keys
   * @returns {Promise<string[]>} Array of all keys
   */
  static async getAllKeys() {
    try {
      return await AsyncStorage.getAllKeys();
    } catch (error) {
      console.error('Error getting storage keys:', error);
      throw error;
    }
  }
}

export default StorageService;
