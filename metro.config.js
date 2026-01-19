const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
// Ensure Metro treats .wasm files as assets so expo-sqlite web worker can load them
config.resolver.assetExts.push('wasm');

module.exports = config;
