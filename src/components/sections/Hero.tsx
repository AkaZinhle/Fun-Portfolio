import React, { useEffect, useRef } from 'react';
import { SakugaButton } from '../effects/SakugaButton';
import { PROFILE } from '../../data/profile';
import { globalAnchorManager } from '../../environment/world/DOMAnchors';
import { 
  ArrowRight, 
  BookOpen
} from 'lucide-react';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (heroRef.current) {
      globalAnchorManager.registerElement('hero-ledge', heroRef.current, 'platform', 'The Highlands');
    }
    return () => {
      globalAnchorManager.unregisterElement('hero-ledge');
    };
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-violet/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full flex flex-col items-center text-center space-y-6 z-10">
        {/* Status Badge (Job Role) */}
        <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-[#272343]/90 border border-[#4a4378] backdrop-blur-md pixel-corners-sm">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d8ff7a] opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#d8ff7a]" />
          </span>
          <span className="text-base sm:text-lg text-[#fbf1d4] tracking-wider font-pixel uppercase font-bold text-glass-clarity">
            AI Engineer | Machine Learning & Agentic Systems Specialist
          </span>
        </div>

        {/* Heading & Tagline */}
        <div className="space-y-4">
          <h1 className="text-[72px] sm:text-[90px] lg:text-[108px] font-bold tracking-tight text-[#fbf1d4] font-display text-canvas-floating leading-none">
            Wongai <span className="text-[#b8b0d4] font-normal">(Zee)</span> Rankin
          </h1>
          <p className="text-[20px] sm:text-[48px] lg:text-[50px] font-semibold font-pixel text-[#ff9a3c] text-canvas-floating max-w-4xl mx-auto leading-snug">
            Engineering autonomous intelligence from model weights to full-stack production.
          </p>
        </div>

        {/* Short description paragraph (up to Asrix BHD) */}
        <p className="text-[#fbf1d4] text-base sm:text-lg leading-relaxed max-w-3xl font-light p-4 sm:p-5 bg-[#272343]/92 border-2 border-[#4a4378] backdrop-blur-md pixel-corners shadow-xl text-center mx-auto font-mono text-glass-clarity">
          Final-year BSc Computer Science (Hons) specialist with <strong className="font-semibold text-[#fbf1d4]">7 years of programming experience</strong> and industry Work-Based Learning at <strong className="font-semibold text-[#fbf1d4]">Asrix BHD</strong>.
        </p>

        {/* Core Highlights Row (4 tag numbers) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 py-2 w-full max-w-4xl mx-auto">
          {PROFILE.stats.map((stat, i) => (
            <div
              key={i}
              className="p-3.5 sm:p-4 bg-[#272343]/90 border border-[#4a4378] backdrop-blur-md hover:border-[#ff9a3c]/60 pixel-corners transition-all text-center flex flex-col items-center justify-center min-w-0 min-h-[115px]"
            >
              <div className="text-3xl sm:text-4xl font-bold font-display text-[#ff9a3c]">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-pixel tracking-wide text-[#fbf1d4] mt-1 whitespace-nowrap uppercase font-bold">{stat.label}</div>
              <div className="text-xs font-mono text-[#b8b0d4] mt-1 leading-snug text-center break-words max-w-full px-1">{stat.desc}</div>
            </div>
          ))}
        </div>

        {/* Action Buttons (3 navigation buttons) */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <a href="#capabilities">
            <SakugaButton variant="primary" size="lg" icon={<BookOpen className="w-4 h-4" />}>
              Explore Skills & Experience
            </SakugaButton>
          </a>

          <a href="#projects">
            <SakugaButton variant="secondary" size="lg" icon={<ArrowRight className="w-4 h-4" />}>
              View Projects
            </SakugaButton>
          </a>

          <a href="#contact">
            <SakugaButton variant="outline" size="lg">
              Get in Touch
            </SakugaButton>
          </a>
        </div>
      </div>
    </section>
  );
};
