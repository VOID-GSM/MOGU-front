import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';

import { AUTH_REDIRECT_URI } from '@/constants/auth';

// Android 는 로그인에 성공해도 '창 닫힘'이 콜백 주소보다 먼저 올 수 있어서 잠깐 기다린다
const ANDROID_LINK_WAIT = 1000;

// 로그인이 끝나면 돌아올 주소
export const getAuthRedirectUri = () => AUTH_REDIRECT_URI;

/**
 * 앱에서 DataGSM 로그인 창을 연다.
 * 돌아온 콜백 주소를 주고, 사용자가 창을 닫았으면 null 을 준다.
 * (웹은 authRedirect.web.ts)
 */
export const openLoginPage = async (url: string): Promise<string | null> => {
  const result = await WebBrowser.openAuthSessionAsync(url, AUTH_REDIRECT_URI);
  if (result.type === 'success') return result.url;
  if (Platform.OS === 'android') {
    await new Promise((resolve) => setTimeout(resolve, ANDROID_LINK_WAIT));
  }
  return null;
};

// 앱은 딥링크(+native-intent)로 받으므로 할 일이 없다
export const takeWebCallbackUrl = (): string | null => null;
