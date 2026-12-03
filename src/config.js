// Konfigurasi Link & Data Rilis Jeda
export const JEDA_CONFIG = {
  appName: "Jeda",
  tagline: "Rebut Kembali Waktumu dari Siklus Doomscrolling",
  version: "v1.0.0",
  releaseDate: "Desember 2026",
  apkSize: "53.4 MB",
  apkSha256: "8a87a3e4d9be3bac6836d534734d93c176d171f67d6eee2a2c73e796cd2381f3",
  buildCommit: "891d685",
  minAndroid: "Android 8.0 (Oreo) atau lebih baru",
  
  // URL Download APK melalui GitHub Releases (APK tidak lagi di-commit ke git)
  downloadUrl: "https://github.com/almer2304/Jeda-/releases/latest/download/jeda.apk",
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
