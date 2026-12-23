import {
  CryptoDigestAlgorithm,
  CryptoEncoding,
  digestStringAsync,
  getRandomBytesAsync,
} from 'expo-crypto';

const NONCE_BYTES = 32;

// 로그인마다 새로 만드는 랜덤 문자열 (소문자 hex 64자)
// getRandomBytes 는 개발 중 Math.random 으로 바뀔 수 있어서 Async 를 쓴다
export const createLoginNonce = async () => {
  const bytes = await getRandomBytesAsync(NONCE_BYTES);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
};

// 로그인을 시작할 때 백엔드에 보내는 nonce 의 SHA-256 해시
// TODO(API 명세): 소문자 hex 로 보낸다. 백엔드가 다른 형식(base64 등)을 원하면 여기만 바꾼다
export const hashLoginNonce = (nonce: string) =>
  digestStringAsync(CryptoDigestAlgorithm.SHA256, nonce, { encoding: CryptoEncoding.HEX });
