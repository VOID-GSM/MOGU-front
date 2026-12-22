// `expo start`가 만들어 주는 expo-env.d.ts가 없으면 만든다 (새로 clone했거나 CI일 때).
const fs = require('fs');

if (!fs.existsSync('expo-env.d.ts')) {
  fs.writeFileSync('expo-env.d.ts', '/// <reference types="expo/types" />\n');
}
