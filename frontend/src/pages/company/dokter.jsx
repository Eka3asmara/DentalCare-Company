import { ArrowRightIcon } from '../../components/Icons';
import { DOCTORS_DATA } from './doctorsData';

export default function Dokter({ onSelectDoctor }) {
  return (
    <div className="w-full py-8 sm:py-12 lg:py-20 bg-[#f9f8ff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 lg:mb-16">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-[#49baff] tracking-tight mb-2 sm:mb-4">
            Kenali Tim Dokter Kami
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-[#333333]/85 leading-relaxed max-w-2xl mx-auto">
            Berkenalan dengan tim dokter yang siap memberikan perawatan gigi dan mulut dengan profesionalisme serta kepedulian terhadap setiap pasien.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {DOCTORS_DATA.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white rounded-2xl overflow-hidden card-shadow hover:shadow-xl transition-all duration-300 flex flex-col border border-slate-100 group"
            >
              <div className="aspect-[3/4] sm:aspect-auto sm:h-64 lg:h-72 w-full bg-slate-100 relative overflow-hidden flex items-center justify-center text-center">
                <img
                  src={doctor.image || ""}
                  alt={doctor.name}
                  className="w-full h-full object-contain sm:object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="inline-block border border-[#adc91f] text-[#adc91f] bg-[#e5ff8f]/20 text-[10px] sm:text-[11px] font-medium px-2 sm:px-3 py-0.5 rounded-full mb-2 sm:mb-3">
                    {`${doctor.role}`}
                  </div>

                  <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-[#333333] mb-3 sm:mb-4 min-h-[28px] sm:min-h-[44px] flex items-center leading-snug">
                    {doctor.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (onSelectDoctor) {
                      onSelectDoctor(doctor.id);
                    }
                  }}
                  className="w-full py-2.5 sm:py-3.5 px-4 bg-[#49baff] hover:bg-[#98cfff] hover:text-[#49baff] text-white text-xs sm:text-sm font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
                >
                  <span>Info Lengkap</span>
                  <ArrowRightIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
