import { useState } from 'react';
import { getRandomRecommendedServices } from './servicesData';
import TreatmentModal from '../../components/TreatmentModal';

import imgGigiBerjejal from '../../assets/image/gigi-berjenjal.webp';
import imgGigiRenggang from '../../assets/image/Gigi-Renggang.webp';
import imgOverbite from '../../assets/image/Overbite.webp';
import imgGigiTonggos from '../../assets/image/Gigi-Tonggos.webp';
import imgGigiCakil from '../../assets/image/Gigi-Cakil.webp';
import imgGigitanTerbuka from '../../assets/image/Gigitan-Terbuka.webp';
import imgGigitanSilang from '../../assets/image/Gigitan-Silang.webp';
import imgImpaksiGigi from '../../assets/image/impaksigigi.webp';

import imgBehelKonvensional from '../../assets/image/Behel-Konvesional.webp';
import imgFastbraces from '../../assets/image/fastbraces.webp';
import imgSelfLigating from '../../assets/image/Behel-Self-Ligating.webp';
import imgInvisibleBraces from '../../assets/image/retainer.webp';
import imgPerawatanBehel from '../../assets/image/Perawatan-Behel.webp';
import imgRetainer from '../../assets/image/retainer.webp';

const BEHEL_CONDITIONS = [
  {
    id: 1,
    title: "Gigi Berjejal",
    image: imgGigiBerjejal,
  },
  {
    id: 2,
    title: "Gigi Renggang",
    image: imgGigiRenggang,
  },
  {
    id: 3,
    title: "Overbite",
    image: imgOverbite,
  },
  {
    id: 4,
    title: "Gigi Tonggos",
    image: imgGigiTonggos,
  },
  {
    id: 5,
    title: "Underbite",
    image: imgGigiCakil,
  },
  {
    id: 6,
    title: "Gigitan Terbuka",
    image: imgGigitanTerbuka,
  },
  {
    id: 7,
    title: "Gigitan Silang",
    image: imgGigitanSilang,
  },
  {
    id: 8,
    title: "Ectopic/Impacted Teeth",
    image: imgImpaksiGigi,
  }
];

const BRACES_TYPES = [
  {
    id: "behel-konvensional",
    title: "Behel Konvensional",
    image: imgBehelKonvensional
  },
  {
    id: "behel-semi-konvensional",
    title: "Behel Semi Konvensional",
    image: imgFastbraces
  },
  {
    id: "behel-self-ligating",
    title: "Behel Self-Ligating",
    image: imgSelfLigating
  },
  {
    id: "invisible-braces",
    title: "Invisible Braces",
    image: imgInvisibleBraces
  }
];

const TREATMENT_TYPES_MODAL_DATA = {
  "behel-konvensional": { 
    id: "behel-konvensional",
    title: "Behel Konvensional",
    image: imgBehelKonvensional,
    desc1: "Behel konvensional merupakan perawatan ortodonti yang menggunakan bracket dan kawat untuk membantu merapikan susunan gigi serta memperbaiki posisi gigitan secara bertahap. Perawatan ini bertujuan mendukung fungsi pengunyahan dan menciptakan susunan gigi yang harmonis.",
    desc2: "IN Dental Care menyediakan pilihan bracket Metal, Ceramic, Mini Diamond, dan Saphire dari China dan USA. Pasien dapat berkonsultasi untuk memilih material yang paling sesuai dengan kebutuhan dan preferensi estetika.",
    headers: ["Jenis Behel", "Negara Asal", "Harga"],
    pricing: [
      { name: "Metal", origin: "China", price: "Rp1.900.000" },
      { name: "Ceramic", origin: "China", price: "Rp3.600.000" },
      { name: "Metal", origin: "USA", price: "Rp4.000.000" },
      { name: "Mini Diamond", origin: "USA", price: "Rp5.000.000" },
      { name: "Ceramic", origin: "USA", price: "Rp5.500.000" },
      { name: "Saphire", origin: "USA", price: "Rp8.500.000" }
    ]
  },
  "behel-semi-konvensional": {
    id: "behel-semi-konvensional",
    title: "Behel Semi Konvensional",
    image: imgFastbraces,
    desc1: "Behel semi konvensional menggunakan teknologi Fastbraces dengan desain bracket segitiga dan kawat khusus untuk menggerakkan mahkota dan akar gigi secara bersamaan sejak awal perawatan.",
    desc2: "Memberikan proses perataan gigi yang lebih cepat, efisien, serta nyaman bagi pasien yang menginginkan hasil optimal dalam waktu yang lebih singkat.",
    headers: ["Jenis Behel", "Harga"],
    pricing: [
      { name: "Fastbraces", price: "Rp8.000.000" }
    ]
  },
  "behel-self-ligating": {
    id: "behel-self-ligating",
    title: "Behel Self-Ligating",
    image: imgSelfLigating,
    desc1: "Behel self-ligating menggunakan klip geser tanpa karet elastis, meminimalkan gesekan kawat sehingga pergerakan gigi terasa lebih lembut dan higienitas gigi lebih terjaga.",
    desc2: "Tersedia pilihan Standard, Premium, Damon Q, dan Damon Q2 baik varian Metal maupun Clear transparan dengan interval kontrol yang lebih longgar.",
    headers: ["Jenis Behel", "Tipe", "Harga"],
    pricing: [
      { name: "Standard Self-Ligating Braces", type: "Metal", price: "Rp6.000.000" },
      { name: "Premium Self-Ligating", type: "Metal", price: "Rp9.000.000" },
      { name: "Damon Q", type: "Metal", price: "Rp14.500.000" },
      { name: "Damon Q", type: "Clear", price: "Rp18.000.000" },
      { name: "Damon Q2", type: "Metal", price: "Rp16.500.000" }
    ]
  },
  "invisible-braces": {
    id: "invisible-braces",
    title: "Invisible Braces",
    image: imgInvisibleBraces,
    desc1: "Invisible braces (aligner transparan) adalah metode perataan gigi modern menggunakan tray bening khusus yang nyaris tidak terlihat saat digunakan.",
    desc2: "Dapat dilepas-pasang mandiri saat makan dan membersihkan gigi, memberikan fleksibilitas dan kenyamanan maksimal dalam beraktivitas.",
    headers: ["Jenis Perawatan", "Harga"],
    pricing: [
      { name: "Basic", price: "Rp16.900.000" },
      { name: "Advanced", price: "Rp21.900.000" }
    ]
  }
};

export default function DetailLayananBehel({ onNavigate, onSelectService }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTreatment, setActiveTreatment] = useState(null);

  const [recommendedServices] = useState(() => getRandomRecommendedServices('behel-gigi'));

  const handleOpenModal = (treatmentId) => {
    const data = TREATMENT_TYPES_MODAL_DATA[treatmentId];
    if (data) {
      setActiveTreatment(data);
      setModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setActiveTreatment(null);
  };

  return (
    <div className="w-full bg-[#f9f8ff]">

      <section className="bg-[#e5ff8f] py-6 sm:py-10 lg:py-16 text-center border-b border-[#adc91f]/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-[40px] font-semibold text-[#93ab19] mb-3 sm:mb-4 tracking-tight">
            Perawatan Behel Gigi
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-[#333333]/90 leading-relaxed max-w-4xl mx-auto px-2 sm:px-0">
            Perawatan untuk merapikan susunan gigi dan memperbaiki posisi gigitan melalui beberapa pilihan metode ortodonti.
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-12 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#49baff] text-center mb-4 sm:mb-8 max-w-3xl mx-auto leading-snug">
            Berikut Beberapa Kondisi Gigi Yang Umumnya Membutuhkan Perawatan Behel.
          </h2>

          <div
            className={
              BEHEL_CONDITIONS.length < 5
                ? `flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-6 mx-auto ${BEHEL_CONDITIONS.length === 3
                  ? "max-w-4xl"
                  : BEHEL_CONDITIONS.length === 4
                    ? "max-w-5xl"
                    : "max-w-4xl"
                }`
                : "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
            }
          >
            {BEHEL_CONDITIONS.map((item) => (
              <div
                key={item.id}
                className={`bg-white rounded-2xl overflow-hidden card-shadow border border-slate-100 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group w-full ${BEHEL_CONDITIONS.length === 3
                    ? "sm:w-[calc(33.333%-16px)] sm:max-w-[280px]"
                    : BEHEL_CONDITIONS.length === 4
                      ? "sm:w-[calc(50%-12px)] md:w-[calc(25%-18px)] sm:max-w-[280px]"
                      : BEHEL_CONDITIONS.length < 5
                        ? "sm:w-60 md:w-64 sm:max-w-[280px]"
                        : "w-full"
                  }`}
              >
                <div className="h-44 sm:h-52 md:h-56 w-full overflow-hidden bg-slate-100 flex items-center justify-center text-center shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 flex items-center justify-center text-center text-xs sm:text-sm text-gray-500 font-medium"
                    loading="lazy"
                  />
                </div>
                <div className="p-2 sm:p-3 w-full flex-1 flex items-center justify-center min-h-[40px] sm:min-h-[56px]">
                  <h3 className="text-sm sm:text-base md:text-lg font-semibold text-[#49baff] leading-snug break-words text-center">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="py-8 sm:py-10 lg:py-16 bg-white/60 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden card-shadow aspect-[4/3] bg-slate-100 border border-slate-100 flex items-center justify-center text-center">
                <img
                  src={imgPerawatanBehel}
                  alt="Manfaat Perawatan Behel Gigi"
                  className="w-full h-full object-cover flex items-center justify-center text-center text-xs sm:text-sm text-gray-500 font-medium"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#333333] mb-3 sm:mb-5">
                Manfaat Behel Gigi
              </h2>

              <div className="space-y-4">
                {[
                  "Merapikan susunan gigi yang tidak teratur.",
                  "Memperbaiki posisi dan hubungan gigitan gigi.",
                  "Membantu meningkatkan fungsi mengunyah.",
                  "Memudahkan pembersihan gigi dan menjaga kebersihan mulut.",
                  "Meningkatkan kepercayaan diri dengan senyum yang lebih rapi."
                ].map((text, idx) => (
                  <div key={idx} className="flex items-start gap-3.5">
                    <div className="w-6 h-6 rounded-full bg-[#84a116] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 shadow-sm">
                      {idx + 1}
                    </div>
                    <p className="text-sm sm:text-base text-[#333333]/90 leading-relaxed">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#49baff] text-center mb-4 sm:mb-8 max-w-3xl mx-auto leading-snug">
            Temukan jenis behel yang sesuai dengan kebutuhan dan kondisi gigi Anda.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {BRACES_TYPES.map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => handleOpenModal(type.id)}
                className="bg-white rounded-2xl overflow-hidden card-shadow border border-slate-100 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-[#49baff]/40 group cursor-pointer text-left w-full focus:outline-none focus:ring-2 focus:ring-[#49baff]/50"
                aria-label={`Lihat detail dan harga ${type.title}`}
              >
                <div className="h-44 sm:h-52 md:h-56 w-full overflow-hidden bg-slate-100 relative flex items-center justify-center text-center">
                  <img
                    src={type.image}
                    alt={type.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-2 sm:p-3 md:p-4 w-full">
                  <h3 className="text-sm sm:text-base md:text-lg font-semibold text-[#49baff] group-hover:text-[#2ca4ee] transition-colors text-center">
                    {type.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>

        </div>
      </section>

      <section className="py-8 sm:py-10 lg:py-16 bg-white/60 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden card-shadow aspect-[4/3] bg-slate-100 border border-slate-100">
                <img
                  src={imgRetainer}
                  alt="Perawatan Retainer Setelah Behel"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#333333] mb-2 sm:mb-3">
                Perawatan Retainer Setelah Behel
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-[#333333]/90 leading-relaxed mb-3 sm:mb-5">
                Setelah behel dilepas, penggunaan retainer menjadi tahap penting untuk mempertahankan posisi gigi agar tetap rapi
                dan tidak kembali bergeser ke posisi semula. Retainer digunakan sesuai anjuran dokter gigi untuk menjaga
                kestabilan hasil perawatan ortodonti.
              </p>

              <div className="space-y-3.5 mb-7">
                {[
                  "Menjaga posisi gigi tetap rapi.",
                  "Mencegah pergeseran gigi (relapse).",
                  "Mempertahankan hasil perawatan behel."
                ].map((text, idx) => (
                  <div key={idx} className="flex items-start gap-3.5">
                    <div className="w-6 h-6 rounded-full bg-[#84a116] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 shadow-sm">
                      {idx + 1}
                    </div>
                    <p className="text-sm sm:text-base text-[#333333]/90 leading-relaxed">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10">
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#333333] mb-2 sm:mb-3">
              Rekomendasi Layanan Lainnya Untuk Anda
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#333333]/85 leading-relaxed">
              Temukan berbagai pilihan perawatan gigi lainnya yang sesuai dengan kebutuhan Anda untuk menjaga kesehatan gigi dan menciptakan senyum yang lebih percaya diri.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {recommendedServices.map((rec) => (
              <div
                key={rec.id}
                className="bg-white rounded-2xl overflow-hidden card-shadow border border-slate-100 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group cursor-pointer"
                onClick={() => {
                  if (onSelectService) {
                    onSelectService(rec.id);
                  } else if (onNavigate) {
                    onNavigate('Layanan');
                  }
                }}
              >
                <div>
                  <div className="h-44 sm:h-52 md:h-56 w-full overflow-hidden bg-slate-100 flex items-center justify-center text-center">
                    <img
                      src={rec.image}
                      alt={rec.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 flex items-center justify-center text-center text-xs sm:text-sm text-gray-500 font-medium"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3 sm:p-4 md:p-5">
                    <h3 className="text-sm sm:text-base md:text-lg font-semibold text-[#49baff] mb-1 sm:mb-1.5 group-hover:text-[#2ca4ee] transition-colors">
                      {rec.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#333333]/90 leading-relaxed">
                      {rec.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <TreatmentModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        treatment={activeTreatment}
      />

    </div>
  );
}
