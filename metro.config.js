// Metro: Expo가 앱 파일들을 하나로 묶어 주는 도구 (npx expo start 할 때 돌아가는 것)
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

// Expo 기본 Metro 설정을 가져온다
const config = getDefaultConfig(__dirname);

// 기본 설정에 NativeWind를 연결한다
// input: Tailwind 설정(@tailwind 3줄)이 들어 있는 css 파일 위치
module.exports = withNativeWind(config, { input: './src/global.css' });
