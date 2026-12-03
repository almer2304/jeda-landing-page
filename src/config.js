// Konfigurasi Link & Data Rilis Jeda
export const JEDA_CONFIG = {
  appName: "Jeda",
  tagline: "Rebut Kembali Waktumu dari Siklus Doomscrolling",
  version: "v1.0.0",
  releaseDate: "Desember 2026",
  apkSize: "19.0 MB",
  apkSha256: "968c3ce6ba1cacaa44827f122df1bf247d1185b980713ebd50f141f8820690fd",
  buildCommit: "270156e",
  minAndroid: "Android 8.0 (Oreo) atau lebih baru",
  
  // URL Download APK langsung dari landing page (arm64-v8a release)
  downloadUrl: "/jeda.apk",
  fallbackDownloadUrl: "#panduan",
  
  githubRepoUrl: "https://github.com/almer2304/Jeda-",
  creatorName: "Tim Jeda",
};

// Alias for convenience across components
export const APP_CONFIG = {
  appName: JEDA_CONFIG.appName,
  version: JEDA_CONFIG.version,
  apkSize: JEDA_CONFIG.apkSize,
  apkSha256: JEDA_CONFIG.apkSha256,
  buildCommit: JEDA_CONFIG.buildCommit,
  apkDownloadUrl: JEDA_CONFIG.downloadUrl,
  downloadUrl: JEDA_CONFIG.downloadUrl,
  githubRepo: JEDA_CONFIG.githubRepoUrl,
  githubRepoUrl: JEDA_CONFIG.githubRepoUrl,
  minAndroid: JEDA_CONFIG.minAndroid,
};
