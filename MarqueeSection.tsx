import React, { useEffect, useRef } from 'react';

const IMAGES = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif"
];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !row1Ref.current || !row2Ref.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      // Moves RIGHT on scroll: translateX(offset - 200)
      const translate1 = offset - 200;
      // Moves LEFT on scroll: translateX(-(offset - 200))
      const translate2 = -(offset - 200);

      row1Ref.current.style.transform = `translate3d(${translate1}px, 0px, 0px)`;
      row2Ref.current.style.transform = `translate3d(${translate2}px, 0px, 0px)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial run to align elements correctly on load
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Tripled images for seamless rendering
  const row1Images = [...IMAGES.slice(0, 11), ...IMAGES.slice(0, 11), ...IMAGES.slice(0, 11)];
  const row2Images = [...IMAGES.slice(11), ...IMAGES.slice(11), ...IMAGES.slice(11)];

  return (
    <section 
      ref={sectionRef} 
      className="bg-[#0C0C0C] w-full pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden flex flex-col gap-3"
    >
      
      {/* Row 1: Moves right on scroll */}
      <div className="w-full flex overflow-hidden">
        <div 
          ref={row1Ref} 
          className="flex gap-3 will-change-transform"
          style={{ transform: 'translate3d(-200px, 0px, 0px)' }}
        >
          {row1Images.map((src, i) => (
            <img 
              key={`row1-${i}`}
              src={src}
              alt={`Marquee Row 1 - ${i}`}
              loading="lazy"
              className="w-[420px] h-[270px] min-w-[420px] min-h-[270px] flex-shrink-0 object-cover rounded-2xl pointer-events-none select-none"
            />
          ))}
        </div>
      </div>

      {/* Row 2: Moves left on scroll */}
      <div className="w-full flex overflow-hidden">
        <div 
          ref={row2Ref} 
          className="flex gap-3 will-change-transform"
          style={{ transform: 'translate3d(200px, 0px, 0px)' }}
        >
          {row2Images.map((src, i) => (
            <img 
              key={`row2-${i}`}
              src={src}
              alt={`Marquee Row 2 - ${i}`}
              loading="lazy"
              className="w-[420px] h-[270px] min-w-[420px] min-h-[270px] flex-shrink-0 object-cover rounded-2xl pointer-events-none select-none"
            />
          ))}
        </div>
      </div>

    </section>
  );
};
