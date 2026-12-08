import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'Apakah data pribadi, isi layar, atau daftar aplikasi saya dikirim ke server?',
    a: 'Tidak. Seluruh aturan penguncian, kuota harian, riwayat niat tertulis, dan streak lokal berjalan 100% di perangkat (offline-first). Bahkan jika Mode Presisi (Accessibility) diaktifkan, Jeda menyetel canRetrieveWindowContent="false" sehingga tidak pernah membaca teks, chat, maupun password. Profil publik & leaderboard hanya menampilkan angka agregat—tidak pernah mengekspos nama aplikasi yang dikunci.',
  },
  {
    q: 'Bagaimana cara kerja fitur Orang Terpercaya (Mode Komitmen) dan apa batasannya?',
    a: 'Kamu bisa menunjuk 1 pengguna Jeda yang saling follow sebagai Orang Terpercaya. Saat Mode Komitmen aktif, permintaan akses sementara 10 menit maupun pelonggaran aturan memerlukan persetujuan mereka (notifikasi push bersifat netral tanpa menampilkan alasan di layar kunci). Orang terpercaya hanya melihat nama pemohon, nama aplikasi pada permintaan tersebut, durasi/ringkasan perubahan, dan alasan—bukan riwayat pemakaian atau aturan lengkap. Fitur ini bertujuan menambah friksi dan akuntabilitas sosial, bukan keamanan mutlak; Jeda tidak memverifikasi identitas fisik akun.',
  },
  {
    q: 'Apa bedanya Jeda dengan Digital Wellbeing bawaan Android?',
    a: 'Digital Wellbeing bawaan mudah diabaikan dalam 1 ketukan. Jeda menambahkan jeda napas sadar (10/30/60 detik), niat tertulis lokal, aturan asimetris (melonggarkan butuh masa tunggu 24/72 jam di Mode Mandiri atau persetujuan Orang Terpercaya di Mode Komitmen), serta ClockGuard monotonik agar kunci tidak bisa diakali dengan mengubah jam HP.',
  },
  {
    q: 'Mengapa izin Aksesibilitas (Mode Presisi) berwarna abu-abu di Android 13/14?',
    a: 'Mode Presisi bersifat opsional (Level 3) dan tidak wajib di awal. Jika ingin mengaktifkannya pada Android 13/14 (Samsung, Xiaomi, Oppo, dll.): buka Pengaturan HP > Aplikasi > Jeda > ketuk ikon titik tiga (⋮) di pojok kanan atas > pilih "Izinkan setelan terbatas" (Allow restricted settings), lalu aktifkan kembali di menu Aksesibilitas.',
  },
  {
    q: 'Apakah Jeda boros baterai di latar belakang?',
    a: 'Tidak. Pemantauan latar belakang berhenti otomatis saat layar mati, menghindari penulisan disk per detik, dan hanya aktif ketika ada aturan yang berjalan. Pada uji perangkat fisik (itel S23 Android 12 selama >2 jam), konsumsi CPU tercatat sekitar 1,49 mAh (~0,03% baterai 5000 mAh) dengan 0 partial wakelock.',
  },
  {
    q: 'Apakah ada cara aman untuk mencoba Jeda pertama kali tanpa takut terkunci lama?',
    a: 'Ya, sebagai opsi tambahan tersedia Mode Demo di tab Pengaturan (hanya bisa dinyalakan saat tidak ada kunci nyata yang aktif). Di Mode Demo, jeda napas dan waktu tunggu dipersingkat serta kunci demo dapat dihapus kapan saja—cocok untuk mengenal alur Jeda pertama kali tanpa mempengaruhi kunci nyata.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 md:py-24 bg-[#FAF7F2] border-t border-[#E6DEC9]/70 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#87A878]/15 text-[#4A6B3D] text-xs font-semibold tracking-wide uppercase mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            Tanya Jawab (FAQ)
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-[#232622] tracking-tight leading-[1.15] mb-4">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-base md:text-lg text-[#555C50] font-sans font-light">
            Penjelasan ringkas dan jujur tentang privasi, izin sistem, Orang Terpercaya, dan cara kerja Jeda.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-[#F5F0E8] border-[#87A878]/50 shadow-xs'
                    : 'bg-[#FAF7F2] border-[#E6DEC9] hover:border-[#87A878]/30'
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full py-5 px-6 flex items-center justify-between text-left gap-4 focus:outline-hidden cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg md:text-xl font-bold text-[#232622]">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full border border-[#E6DEC9] flex items-center justify-center shrink-0 text-[#4A6B3D] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-[#87A878]/15' : 'bg-white'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm md:text-base text-[#555C50] leading-relaxed border-t border-[#E6DEC9]/40 font-sans">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
