// 웹: expo-secure-store 를 지원하지 않아서 sessionStorage 에 저장한다
// 새로고침해도 유지되고, 탭을 닫으면 지워진다
export const secureStorage = {
  getItem: async (key: string): Promise<string | null> => window.sessionStorage.getItem(key),
  setItem: async (key: string, value: string) => window.sessionStorage.setItem(key, value),
  removeItem: async (key: string) => window.sessionStorage.removeItem(key),
};
