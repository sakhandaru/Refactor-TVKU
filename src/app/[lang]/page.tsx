// src/app/[lang]/page.tsx

import BeritaTerbaruSection from "@/app/components/beranda/BeritaTerbaruSection";
// Impor section lain akan ditambahkan di sini nanti
import SliderSection from "@/app/components/beranda/SliderSection";
import WhoWeAre from "@/app/components/beranda/WhoWeAre";
import OurProgramSection from "@/app/components/beranda/OurProgramSection";
import KerjasamaSection from "@/app/components/beranda/KerjasamaSection";

export default function HomePage() {
  return (
    <>
      <SliderSection />
      <WhoWeAre />
      <OurProgramSection />
      <BeritaTerbaruSection />
      <KerjasamaSection />
    </>
  );
}