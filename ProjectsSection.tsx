import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';

interface Project {
  number: string;
  category: string;
  name: string;
  imgCol1Top: string;
  imgCol1Bot: string;
  imgCol2?: string;
  videoUrl?: string;
}

const PROJECTS_DATA: Project[] = [
  {
    number: "01",
    category: "Client",
    name: "Nextlevel Studio",
    imgCol1Top: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
    imgCol1Bot: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
    videoUrl: "project1.mov"
  },
  {
    number: "02",
    category: "Personal",
    name: "Aura Brand Identity",
    imgCol1Top: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
    imgCol1Bot: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
    videoUrl: "project2.mov"
  },
  {
    number: "03",
    category: "Client",
    name: "Solaris Digital",
    imgCol1Top: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
    imgCol1Bot: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
    videoUrl: "project3.mov"
  }
];

const ProjectCard: React.FC<{
  project: Project;
  index: number;
  totalCards: number;
}> = ({ project, index, totalCards }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track the scroll progress of the container parent to trigger scale effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  // Calculate targetScale: targetScale = 1 - (totalCards - 1 - index) * 0.03
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  
  // Transform scale from 1.0 down to targetScale as we scroll past
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div 
      ref={containerRef} 
      className="h-[85vh] w-full flex items-start justify-center relative mb-12 sm:mb-16 md:mb-20"
    >
      <motion.div
        style={{
          scale,
          top: `calc(clamp(6rem, 12vh, 8rem) + ${index * 28}px)`,
        }}
        className="sticky w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col justify-between"
      >
        
        {/* Top Row: Info & Action */}
        <div className="flex justify-between items-center w-full mb-6 md:mb-8">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <div 
              className="font-black text-[#D7E2EA] leading-none select-none"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 90px)' }}
            >
              {project.number}
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm font-light">
                {project.category}
              </span>
              <h3 
                className="text-[#D7E2EA] font-semibold uppercase leading-none mt-1"
                style={{ fontSize: 'clamp(1rem, 2.5vw, 1.8rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>
          <LiveProjectButton />
        </div>

        {/* Bottom Row: Dynamic Two-Column Image Grid */}
        <div className="flex gap-4 sm:gap-6 md:gap-8 w-full items-stretch flex-grow overflow-hidden">
          
          {/* Left Column (40% width) - 2 stacked images */}
          <div className="w-[40%] flex flex-col gap-4 sm:gap-6">
            <img
              src={project.imgCol1Top}
              alt={`${project.name} Details 1`}
              className="w-full object-cover rounded-[20px] sm:rounded-[30px] md:rounded-[40px]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
              loading="lazy"
            />
            <img
              src={project.imgCol1Bot}
              alt={`${project.name} Details 2`}
              className="w-full object-cover rounded-[20px] sm:rounded-[30px] md:rounded-[40px] flex-grow"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
              loading="lazy"
            />
          </div>

          {/* Right Column (60% width) - 1 tall image or video */}
          <div className="w-[60%] flex overflow-hidden rounded-[20px] sm:rounded-[30px] md:rounded-[40px]">
            {project.videoUrl ? (
              <video
                src={project.videoUrl}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover pointer-events-none select-none"
              />
            ) : (
              <img
                src={project.imgCol2}
                alt={`${project.name} Hero`}
                className="w-full object-cover h-full"
                loading="lazy"
              />
            )}
          </div>

        </div>

      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section 
      id="projects"
      className="bg-[#0C0C0C] text-[#D7E2EA] w-full rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 py-20 relative z-30 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        
        {/* Section Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2 
            className="hero-heading font-black uppercase tracking-tight leading-none mb-16 sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Project
          </h2>
        </FadeIn>

        {/* Project Cards Stack */}
        <div className="flex flex-col w-full relative">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectCard 
              key={project.number} 
              project={project} 
              index={index} 
              totalCards={PROJECTS_DATA.length} 
            />
          ))}
        </div>

      </div>
    </section>
  );
};
