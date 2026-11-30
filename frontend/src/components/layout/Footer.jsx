import React from 'react';
import { MapPinIcon, PhoneIcon, MailIcon, TikTokIcon, InstagramIcon } from '../Icons';

export default function Footer({ onNavigate }) {
  const handleNavClick = (target) => {
    if (target.toLowerCase() === 'kontak') {
      const el = document.getElementById('kontak');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (onNavigate) {
        onNavigate('Beranda');
        setTimeout(() => {
          const el = document.getElementById('kontak');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 150);
      }
      return;
    }

    const pageMap = {
      beranda: 'Beranda',
      profil: 'Profil',
      dokter: 'Dokter',
      layanan: 'Layanan',
    };
    const page = pageMap[target.toLowerCase()] || target;
    if (onNavigate) {
      onNavigate(page);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  return (
    <footer className="bg-[#e5ff8f] text-[#333333] pt-10 sm:pt-14 pb-8 sm:pb-10 border-t border-[#adc91f]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 pb-8 sm:pb-12 border-b border-[#adc91f]/25">

          {/* Column 1: Navigasi (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className="text-sm sm:text-base font-semibold text-[#7c9e10] mb-3 sm:mb-5">
              Navigasi
            </h4>
            <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm font-medium text-[#333333]">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('profil')}
                  className="hover:text-[#49baff] transition-colors cursor-pointer"
                >
                  Profil
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('dokter')}
                  className="hover:text-[#49baff] transition-colors cursor-pointer"
                >
                  Dokter
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('layanan')}
                  className="hover:text-[#49baff] transition-colors cursor-pointer"
                >
                  Layanan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('kontak')}
                  className="hover:text-[#49baff] transition-colors cursor-pointer"
                >
                  Kontak
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Lokasi Cabang (lg:col-span-4) */}
          <div className="lg:col-span-4">
            <h4 className="text-sm sm:text-base font-semibold text-[#7c9e10] mb-3 sm:mb-5">
              Lokasi Cabang
            </h4>

            <div className="space-y-4 sm:space-y-5 text-xs sm:text-sm text-[#333333]">
              {/* Cabang 1 */}
              <div>
                <div className="flex items-center gap-2 font-medium mb-1 text-[#333333]">
                  <MapPinIcon className="w-4 h-4 text-[#333333] shrink-0" />
                  <span>Cabang 1</span>
                </div>
                <p className="text-xs text-[#333333]/85 leading-relaxed pl-6">
                  Jl. Garuda No.21, RT.6/RW.1, Petukangan Sel., Kec. Pesanggrahan, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12320
                </p>
              </div>

              {/* Cabang 2 */}
              <div>
                <div className="flex items-center gap-2 font-medium mb-1 text-[#333333]">
                  <MapPinIcon className="w-4 h-4 text-[#333333] shrink-0" />
                  <span>Cabang 2</span>
                </div>
                <p className="text-xs text-[#333333]/85 leading-relaxed pl-6">
                  Jl. H. Muchtar Raya No.9D, RT.1/RW.06, Petukangan Utara, JAKARTA, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12260
                </p>
              </div>
            </div>
          </div>

          {/* Column 3: Kontak (lg:col-span-4) */}
          <div className="lg:col-span-4">
            <h4 className="text-sm sm:text-base font-semibold text-[#7c9e10] mb-3 sm:mb-5">
              Kontak
            </h4>

            <div className="space-y-4 sm:space-y-5 text-xs sm:text-sm text-[#333333]">
              {/* Kontak Cabang 1 */}
              <div>
                <h5 className="font-medium mb-1.5 text-[#333333]">
                  Kontak Cabang Garuda
                </h5>
                <div className="space-y-1 pl-1">
                  <a
                    href="https://wa.me/628121915700?text=Halo%20Admin%20In%20Dental%20Care%20Cabang%20Garuda%0A%0ASaya%20ingin%20membuat%20janji%20konsultasi%20atau%20perawatan%20gigi.%20mohon%20informasi%20jadwal%20dokter%20yang%20tersedia.%20Terima%20Kasih"
                    className="flex items-center gap-2.5 text-xs hover:text-[#49baff] transition-colors"
                  >
                    <PhoneIcon className="w-3.5 h-3.5 text-[#333333]" />
                    <span>+62 812-1915-700</span>
                  </a>
                  <a
                    href="mailto:indentalcareclinic@gmail.com"
                    className="flex items-center gap-2.5 text-xs hover:text-[#49baff] transition-colors"
                  >
                    <MailIcon className="w-3.5 h-3.5 text-[#333333]" />
                    <span>indentalcareclinic@gmail.com</span>
                  </a>
                </div>
              </div>

              {/* Kontak Cabang 2 */}
              <div>
                <h5 className="font-medium mb-1.5 text-[#333333]">
                  Kontak Cabang Muchtar
                </h5>
                <div className="space-y-1 pl-1">
                  <a
                    href="https://wa.me/628119239700?text=Halo%20Admin%20In%20Dental%20Care%20Cabang%20Muchtar%20Raya%0A%0ASaya%20ingin%20membuat%20janji%20konsultasi%20atau%20perawatan%20gigi.%20mohon%20informasi%20jadwal%20dokter%20yang%20tersedia.%20Terima%20Kasih"
                    className="flex items-center gap-2.5 text-xs hover:text-[#49baff] transition-colors"
                  >
                    <PhoneIcon className="w-3.5 h-3.5 text-[#333333]" />
                    <span>+62 811-9239-700</span>
                  </a>
                  <a
                    href="mailto:indentalcareclinic@gmail.com"
                    className="flex items-center gap-2.5 text-xs hover:text-[#49baff] transition-colors"
                  >
                    <MailIcon className="w-3.5 h-3.5 text-[#333333]" />
                    <span>indentalcareclinic@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Ikuti Media Sosial Kami (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className="text-sm sm:text-base font-semibold text-[#7c9e10] mb-3 sm:mb-5">
              Ikuti Media Sosial Kami
            </h4>

            <div className="flex items-center gap-3">
              {/* TikTok */}
              <a
                href="https://tiktok.com/@in.dental.care.cl"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-black text-white flex items-center justify-center hover:opacity-80 transition-opacity"
                aria-label="TikTok IN Dental Care"
              >
                <TikTokIcon className="w-4 h-4 text-white" />
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com/indentalcareclinic"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-black text-white flex items-center justify-center hover:opacity-80 transition-opacity"
                aria-label="Instagram IN Dental Care"
              >
                <InstagramIcon className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 text-center">
          <p className="text-xs sm:text-sm font-base text-[#333333]/80">
            &copy; 2026 IN Dental Care
          </p>
        </div>

      </div>
    </footer>
  );
}
