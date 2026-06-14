import React from 'react';
import { FadeIn } from '../components/FadeIn';

export const ContactSection: React.FC = () => {
  return (
    <section 
      id="contact" 
      className="bg-[#0C0C0C] text-[#D7E2EA] w-full px-5 sm:px-8 md:px-10 py-24 sm:py-32 relative z-40 border-t border-[rgba(215,226,234,0.1)] flex flex-col items-center justify-center text-center overflow-hidden"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-10 sm:gap-14">
        
        {/* Call to action */}
        <FadeIn delay={0} y={30}>
          <h2 
            className="hero-heading font-black uppercase tracking-tight leading-none"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 100px)' }}
          >
            let&apos;s build together
          </h2>
        </FadeIn>

        {/* Email Address */}
        <FadeIn delay={0.1} y={30}>
          <a 
            href="mailto:alokchauhan1401@gmail.com" 
            className="text-[#D7E2EA] font-light uppercase tracking-widest hover:text-[#B600A8] transition-colors duration-300 border-b-2 border-[#D7E2EA] hover:border-[#B600A8] pb-1"
            style={{ fontSize: 'clamp(1.2rem, 3.5vw, 2.5rem)' }}
          >
            alokchauhan1401@gmail.com
          </a>
        </FadeIn>

        {/* Footer social links */}
        <FadeIn delay={0.2} y={30} className="w-full mt-10">
          <div className="flex flex-wrap justify-center gap-8 sm:gap-12 text-sm sm:text-base tracking-widest uppercase font-medium">
            <a href="https://www.instagram.com/alok.thakur_14?igsh=MXVtMTF6Y2Z2amd3" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity duration-200">Instagram</a>
            <a href="#artstation" className="hover:opacity-70 transition-opacity duration-200">ArtStation</a>
            <a href="#linkedin" className="hover:opacity-70 transition-opacity duration-200">LinkedIn</a>
            <a href="#twitter" className="hover:opacity-70 transition-opacity duration-200">Twitter</a>
          </div>
        </FadeIn>

        {/* Copyright */}
        <FadeIn delay={0.3} y={15} className="mt-12">
          <p className="text-xs sm:text-sm text-[#D7E2EA]/40 uppercase tracking-wider font-light">
            © {new Date().getFullYear()} ALOK. ALL RIGHTS RESERVED.
          </p>
        </FadeIn>

      </div>
    </section>
  );
};
