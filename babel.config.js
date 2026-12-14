// Babel: 우리가 쓴 코드를 앱이 이해할 수 있는 코드로 바꿔 주는 도구
module.exports = function (api) {
  // 설정을 한 번만 읽고 저장해 둔다 (빌드 속도 향상)
  api.cache(true);

  return {
    presets: [
      // Expo 기본 설정 + JSX에서 className을 쓸 수 있게 NativeWind 연결
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      // NativeWind가 className을 React Native 스타일로 바꿔 주는 설정
      'nativewind/babel',
    ],
  };
};
