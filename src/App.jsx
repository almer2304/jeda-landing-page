import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LockModesSection from './components/LockModesSection';
import Features from './components/Features';
import ApkGuide from './components/ApkGuide';
import Faq from './components/Faq';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#232622] font-sans antialiased selection:bg-[#87A878]/30 selection:text-[#232622]">
      {/* Top sticky navigation bar */}
      <Navbar />

      {/* Main page content — ringkas, fokus pada inti Jeda */}
      <main>
        {/* 1. Hero: Nilai utama & unduh APK */}
        <Hero />

        {/* 2. 3 Tipe Penguncian: Detoks Penuh, Jadwal Harian, & Kuota Harian */}
        <LockModesSection />

        {/* 3. Fitur Utama: Mindful Pause, ClockGuard, Orang Terpercaya, Privasi Offline-First */}
        <Features />

        {/* 4. Panduan Instalasi APK + catatan Kunci Ketat & info singkat Mode Demo */}
        <ApkGuide />

        {/* 5. FAQ Ringkas: Privasi, izin, Orang Terpercaya, baterai, & Mode Demo */}
        <Faq />
      </main>

      <Footer />
    </div>
  );
}

export default App;
