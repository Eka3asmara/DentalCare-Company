import imgIndira from '../../assets/image/dokter-indira-bg.webp';
import imgMhay from '../../assets/image/dokter-mhay-chyntha.webp';
import imgMan from '../../assets/image/avatar-blank-man.webp';
import imgWoman from '../../assets/image/avatar-blank-woman.webp';

export const DOCTORS_DATA = [
  {
    id: "drg-indira",
    name: "drg. Indira Nugrahani",
    role: "Dokter Gigi Umum",
    image: imgIndira,
    bio: "Dokter IN Dental Care berkomitmen memberikan pelayanan kesehatan gigi dan mulut yang profesional, ramah, dan berkualitas, dengan mengutamakan kenyamanan serta kebutuhan setiap pasien.",
    schedulesBranch1: [
      { day: "Senin", time: "15.00 - 21.00", status: "Praktik" },
      { day: "Selasa", time: "09.00 - 21.00", status: "Praktik" },
      { day: "Kamis", time: "15.00 - 21.00", status: "Praktik" },
      { day: "Jumat", time: "15.00 - 21.00", status: "Praktik" },
      { day: "Sabtu", time: "09.00 - 21.00", status: "Praktik" }
    ],
    schedulesBranch2: [
      { day: "Rabu", time: "15.00 - 21.00", status: "Praktik" },
      { day: "Minggu", time: "09.00 - 21.00", status: "Praktik" }
    ]
  },
  {
    id: "drg-mhay",
    name: "drg. Mhay Chyntha Hariyana",
    role: "Dokter Gigi Umum",
    image: imgMhay,
    bio: "Dokter IN Dental Care berkomitmen memberikan pelayanan kesehatan gigi dan mulut yang profesional, ramah, dan berkualitas, dengan mengutamakan kenyamanan serta kebutuhan setiap pasien.",
    schedulesBranch1: [
      { day: "Senin", time: "09.00 - 15.00", status: "Praktik" },
      { day: "Kamis", time: "09.00 - 15.00", status: "Praktik" }
    ],
    schedulesBranch2: [
      { day: "Selasa", time: "09.00 - 21.00", status: "Praktik" },
      { day: "Rabu", time: "09.00 - 15.00", status: "Praktik" }
    ]
  },
  {
    id: "drg-larena",
    name: "drg. Larena",
    role: "Dokter Gigi Umum",
    image: imgWoman,
    bio: "Dokter IN Dental Care berkomitmen memberikan pelayanan kesehatan gigi dan mulut yang profesional, ramah, dan berkualitas, dengan mengutamakan kenyamanan serta kebutuhan setiap pasien.",
    schedulesBranch1: [
      { day: "Jumat", time: "09.00 - 15.00", status: "Praktik" },
      { day: "Minggu", time: "09.00 - 21.00", status: "Praktik" }
    ],
    schedulesBranch2: [
      { day: "Sabtu", time: "09.00 - 15.00", status: "Praktik" }
    ]
  },
  {
    id: "drg-fara",
    name: "drg. Fara",
    role: "Dokter Gigi Umum",
    image: imgWoman,
    bio: "Dokter IN Dental Care berkomitmen memberikan pelayanan kesehatan gigi dan mulut yang profesional, ramah, dan berkualitas, dengan mengutamakan kenyamanan serta kebutuhan setiap pasien.",
    schedulesBranch1: [
      { day: "Rabu", time: "09.00 - 21.00", status: "Praktik" }
    ],
    schedulesBranch2: []
  },
  {
    id: "drg-sarah",
    name: "drg. Sarah",
    role: "Dokter Gigi Umum",
    image: imgWoman,
    bio: "Dokter IN Dental Care berkomitmen memberikan pelayanan kesehatan gigi dan mulut yang profesional, ramah, dan berkualitas, dengan mengutamakan kenyamanan serta kebutuhan setiap pasien.",
    schedulesBranch1: [],
    schedulesBranch2: [
      { day: "Senin", time: "09.00 - 15.00", status: "Praktik" },
      { day: "Kamis", time: "09.00 - 21.00", status: "Praktik" }
    ]
  },
  {
    id: "drg-sherly",
    name: "drg. Sherly",
    role: "Dokter Gigi Umum",
    image: imgWoman,
    bio: "Dokter IN Dental Care berkomitmen memberikan pelayanan kesehatan gigi dan mulut yang profesional, ramah, dan berkualitas, dengan mengutamakan kenyamanan serta kebutuhan setiap pasien.",
    schedulesBranch1: [],
    schedulesBranch2: [
      { day: "Jumat", time: "09.00 - 21.00", status: "Praktik" },
      { day: "Sabtu", time: "15.00 - 21.00", status: "Praktik" }
    ]
  },
  {
    id: "drg-adria",
    name: "drg. Adria Permana Putra, Sp.BM",
    role: "Dokter Gigi Spesialis Bedah Mulut",
    image: imgMan,
    bio: "Dokter IN Dental Care berkomitmen memberikan pelayanan kesehatan gigi dan mulut yang profesional, ramah, dan berkualitas, dengan mengutamakan kenyamanan serta kebutuhan setiap pasien.",
    consultationNote: "Jika ingin berkonsultasi dengan drg. Adria Permana Putra, Sp.BM, harap hubungi admin terlebih dahulu untuk informasi dan penjadwalan janji temu.",
    schedulesBranch1: [],
    schedulesBranch2: []
  }
];
