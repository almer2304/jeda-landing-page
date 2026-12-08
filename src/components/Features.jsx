import React from 'react';
import { Wind, Clock, Shield, Users, BarChart3, Lock, CheckCircle2 } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Wind className="w-6 h-6 text-[#4A6B3D]" />,
      badge: 'MINDFUL FRICTION',
      title: 'Jeda Bernapas & Tangga Izin',
      description:
        'Sebelum membuka aplikasi yang dibatasi, Jeda memberi jeda napas bertingkat (10/30/60 detik) dan kolom niat tertulis lokal (maks 3 izin 10 menit/hari di Mode Mandiri) untuk memutus refleks impulsif.',
    },
    {
      icon: <Clock className="w-6 h-6 text-[#4A6B3D]" />,
      badge: 'ATURAN ASIMETRIS',
      title: 'ClockGuard Anti-Ubah Jam',
      description:
        'Memperketat aturan langsung berlaku, sedangkan melonggarkan atau menghapus butuh masa tunggu (24/72 jam di Mandiri). Seluruh durasi memakai jam monotonik yang kebal manipulasi tanggal/jam HP.',
    },
    {
      icon: <Users className="w-6 h-6 text-[#4A6B3D]" />,
      badge: 'MODE KOMITMEN',
      title: 'Orang Terpercaya (Akuntabilitas)',
      description:
        'Tunjuk satu teman saling follow (orang tua, wali, kakak, sahabat, atau guru BK) untuk menyetujui izin akses sementara maupun pelonggaran aturan. Dirancang untuk akuntabilitas sosial, bukan verifikasi identitas fisik.',
    },
    {
      icon: <Shield className="w-6 h-6 text-[#4A6B3D]" />,
      badge: 'TANPA DEVICE ADMIN',
      title: 'Kunci Ketat & Panel Ketahanan',
      description:
        'Menahan refleks membuka Pengaturan selama sesi Detoks Penuh dan memberi peringatan lokal jika izin dicabut—tanpa meminta izin Administrator Perangkat maupun VPN pihak ketiga.',
    },
    {
      icon: <Lock className="w-6 h-6 text-[#4A6B3D]" />,
      badge: 'OFFLINE-FIRST',
      title: 'Privasi Default & Streak Lokal',
      description:
        'Semua aturan kunci, riwayat niat, dan streak hari bersih berjalan 100% lokal di perangkat. Profil publik & leaderboard hanya menampilkan angka agregat—tidak pernah mengekspos nama aplikasi yang kamu kunci.',
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-[#4A6B3D]" />,
      badge: 'KOMUNITAS & EDUKASI',
      title: 'Tantangan Fokus & Latihan Napas',
      description:
        'Ikuti tantangan fokus bersama teman, kumpulkan lencana kebiasaan, bandingkan waktu layar per aplikasi secara lokal, dan akses latihan pernapasan Box Breathing kapan saja.',
    },
  ];

  return (
    <section id="fitur" className="py-20 md:py-24 bg-[#F5F0E8]/50 border-t border-[#232622]/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-mono uppercase tracking-widest text-[#4A6B3D] font-bold">
            [ FITUR UTAMA ]
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#232622] mt-2 mb-4 font-serif-editorial">
            Fokus yang Terjaga Tanpa Merasa Dipenjara
          </h2>
          <p className="text-base text-[#5A5F56]">
            Enam fondasi utama Jeda untuk membangun kebiasaan digital yang sehat, privat, dan berkelanjutan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat) => (
            <div
              key={feat.title}
              className="bg-white p-7 rounded-3xl border border-[#232622]/8 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#F5F0E8] flex items-center justify-center">
                    {feat.icon}
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-wider px-2.5 py-1 rounded-full bg-[#87A878]/15 text-[#3E5C33]">
                    {feat.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#232622] mb-2.5 font-serif-editorial">
                  {feat.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#5A5F56] leading-relaxed">
                  {feat.description}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-[#232622]/5 flex items-center gap-1.5 text-xs text-[#4A6B3D] font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Tersedia di Jeda</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
