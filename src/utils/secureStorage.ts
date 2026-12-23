import * as SecureStore from 'expo-secure-store';

// 앱(iOS/Android): 기기의 암호화 저장소(Keychain/Keystore)에 저장한다
// 웹은 secureStorage.web.ts 가 대신 쓰인다
export const secureStorage = {
  getItem: (key: string) => SecureStore.getItemAsync(key),
  setItem: (key: string, value: string) => SecureStore.setItemAsync(key, value),
  removeItem: (key: string) => SecureStore.deleteItemAsync(key),
};
