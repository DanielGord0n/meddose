const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

config.resolver.assetExts.push("svg");
config.resolver.sourceExts.push("ts", "tsx", "js", "jsx", "json");

module.exports = config;
