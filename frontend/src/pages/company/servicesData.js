import imgScalling from '../../assets/image/scalling-gigi.webp';
import imgRootCanal from '../../assets/image/root-canal-treatment.webp';
import imgCabutGigi from '../../assets/image/cabut-gigi.webp';
import imgBehel from '../../assets/image/Perawatan-Behel.webp';
import imgGigiPalsu from '../../assets/image/gigi-palsu-lepasan.webp';
import imgCrownGigi from '../../assets/image/crown-gigi.webp';
import imgImplan from '../../assets/image/implan-gigi.webp';
import imgEstetik from '../../assets/image/Perawatan-estetik.webp';

export const SERVICES_PAGE_DATA = [
  {
    id: "behel-gigi",
    title: "Perawatan Behel Gigi",
    description: "Perawatan untuk merapikan susunan gigi dan memperbaiki posisi gigitan melalui beberapa pilihan metode ortodonti.",
    image: imgBehel,
    category: "Ortodonti"
  },
  {
    id: "gigi-umum",
    title: "Perawatan Gigi Umum",
    description: "Perawatan untuk menjaga kesehatan gigi dan gusi, membersihkan plak, mengatasi kerusakan gigi, serta menangani kondisi tertentu pada jaringan gigi dan gusi.",
    image: imgScalling,
    category: "Preventif & Konservasi"
  },
  {
    id: "saluran-akar",
    title: "Perawatan Saluran Akar",
    description: "Perawatan untuk menangani infeksi atau kerusakan pada jaringan pulpa gigi dengan tujuan mempertahankan gigi agar tetap dapat digunakan.",
    image: imgRootCanal,
    category: "Endodonti"
  },
  {
    id: "pencabutan-gigi",
    title: "Pencabutan Gigi",
    description: "Tindakan pencabutan gigi yang dilakukan berdasarkan kondisi gigi, tingkat kesulitan, dan kebutuhan perawatan pasien.",
    image: imgCabutGigi,
    category: "Bedah Mulut"
  },
  {
    id: "gigi-palsu",
    title: "Gigi Palsu",
    description: "Perawatan untuk menggantikan gigi yang hilang serta mengembalikan fungsi pengunyahan, bicara, dan estetika senyum.",
    image: imgGigiPalsu,
    category: "Prostodonsia"
  },
  {
    id: "crown-gigi",
    title: "Crown Gigi",
    description: "Perawatan untuk memperbaiki bentuk, kekuatan, dan struktur gigi yang rusak atau rapuh menggunakan mahkota tiruan.",
    image: imgCrownGigi,
    category: "Prostodonsia"
  },
  {
    id: "implan-gigi",
    title: "Implan Gigi",
    description: "Perawatan untuk menggantikan akar gigi yang hilang menggunakan implan sebagai penyangga gigi pengganti.",
    image: imgImplan,
    category: "Implantologi"
  },
  {
    id: "estetik-gigi",
    title: "Perawatan Estetik Gigi",
    description: "Perawatan untuk meningkatkan penampilan gigi melalui tindakan pemutihan warna gigi dan perbaikan tampilan permukaan gigi.",
    image: imgEstetik,
    category: "Estetika Gigi"
  }
];

export function getRandomRecommendedServices(currentServiceId, count = 3) {
  const remaining = SERVICES_PAGE_DATA.filter((s) => s.id !== currentServiceId);
  const shuffled = [...remaining];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

