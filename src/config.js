// Konfigurasi Link & Data Rilis Jeda
export const JEDA_CONFIG = {
  appName: "Jeda",
  tagline: "Rebut Kembali Waktumu dari Siklus Doomscrolling",
  version: "v1.0.0",
  releaseDate: "Oktober 2026",
  apkSize: "53.9 MB",
  apkSha256: "eb163fdf5c386df476dc0e1645965a138eb9ff1b9d23349aa1ff41714cc096ff",
  buildCommit: "498a6a6",
  minAndroid: "Android 8.0 (Oreo) atau lebih baru",
  
  // URL Download APK:
  // Mengarah langsung ke file APK rilis di folder public/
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
