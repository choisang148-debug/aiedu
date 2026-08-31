import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, SlidersHorizontal, Camera, Palette } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  image: string;
  paletteTag: string;
  paletteColor: string;
  badgeBg: string;
  cameraInfo: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    title: '삼청의 아침과 침묵의 벽',
    subtitle: '선명한 자연광이 빚어낸 딥 에메랄드와 아이보리 섀도우',
    author: '윤서일 디렉터',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
    paletteTag: 'Deep Emerald Tone',
    paletteColor: '#0D4530',
    badgeBg: '#D1EAE0',
    cameraInfo: 'Hasselblad 907X · 45mm · f/4.0 · 1/60s',
  },
  {
    id: 'slide-2',
    title: '서랍 속의 파스텔 온기',
    subtitle: '기억의 질감을 투영하는 클래식 딥 카민 로즈 필름',
    author: '한예린 큐레이터',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1600&q=85',
    paletteTag: 'Carmine Rose Palette',
    paletteColor: '#6E0D2C',
    badgeBg: '#FAD6DF',
    cameraInfo: 'Mamiya 7 II · Portra 160 · 80mm · f/4.0',
  },
  {
    id: 'slide-3',
    title: '공간의 여백과 청량한 선',
    subtitle: '미니멀한 직선미와 프러시안 사파이어의 짙은 대비',
    author: '민경훈 컬러리스트',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1600&q=85',
    paletteTag: 'Prussian Sapphire Look',
    paletteColor: '#0A3158',
    badgeBg: '#D8E6F7',
    cameraInfo: 'Leica SL2 · 35mm Summicron · f/2.8',
  },
];

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onOpenConsulting: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onOpenConsulting }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section id="hero-section" className="pt-28 pb-16 md:pt-36 md:pb-20 border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Top Header Statement with Geometric Balance Layout */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-12">
          <div className="max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#185E43] mb-4 block font-medium">
              Academy Vision · Photography & Visual Arts
            </span>

            <h1
              id="hero-main-headline"
              className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#2C2C2A] tracking-tight leading-[1.1] font-serif-title mb-6"
            >
              시선을 담는<br />
              <span className="italic font-light text-[#185E43]">유연한 감각</span>
            </h1>

            <p className="text-sm sm:text-base text-[#2C2C2A]/75 font-normal leading-relaxed max-w-xl mb-8">
              삼청동 고즈넉한 한옥과 자연광 갤러리 속에서 시작되는 사진의 미학.
              기계적 기술을 넘어, 덜어냄의 미학과 깊이 있는 색채 대비로 나만의 시각적 언어를 구축합니다.
            </p>

            {/* Geometric Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                id="hero-btn-education"
                onClick={() => onNavigate('education')}
                className="px-6 py-3.5 border border-[#2C2C2A] text-[#2C2C2A] text-[11px] uppercase tracking-widest font-medium hover:bg-[#2C2C2A] hover:text-white transition-all shadow-xs"
              >
                Education
              </button>

              <button
                id="hero-btn-exhibition"
                onClick={() => onNavigate('exhibitions')}
                className="px-6 py-3.5 bg-[#D1EAE0] text-[#0D4530] text-[11px] uppercase tracking-widest font-medium border border-[#8CCDB3] hover:bg-[#BFE0D2] transition-all"
              >
                Exhibition
              </button>

              <button
                id="hero-btn-consulting"
                onClick={() => onNavigate('consulting')}
                className="px-6 py-3.5 bg-[#FAD6DF] text-[#6E0D2C] text-[11px] uppercase tracking-widest font-medium border border-[#F0A2B9] hover:bg-[#F5BFCF] transition-all"
              >
                Consulting
              </button>
            </div>
          </div>

          {/* Geometric Balance Three-Frame Preview Strip */}
          <div className="w-full lg:w-[420px] h-[180px] sm:h-[200px] flex space-x-3 overflow-hidden bg-[#FAF7F2] p-2 border border-[#E5E0D8]">
            <div
              onClick={() => setCurrentSlide(0)}
              className={`w-1/3 h-full flex-shrink-0 flex flex-col items-center justify-between p-3 border transition-all cursor-pointer ${
                currentSlide === 0
                  ? 'bg-[#D1EAE0] border-[#185E43] text-[#0D4530]'
                  : 'bg-[#D1EAE0]/50 border-[#185E43]/20 hover:border-[#185E43]'
              }`}
            >
              <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-[#185E43]">01</span>
              <span className="italic text-xs text-[#0D4530] font-serif-title font-medium">Frame 01</span>
              <span className="text-[9px] uppercase tracking-widest text-[#0D4530]/70 font-semibold">Deep Emerald</span>
            </div>

            <div
              onClick={() => setCurrentSlide(1)}
              className={`w-1/3 h-full flex-shrink-0 flex flex-col items-center justify-between p-3 border transition-all cursor-pointer ${
                currentSlide === 1
                  ? 'bg-[#FAD6DF] border-[#9B1D45] text-[#6E0D2C]'
                  : 'bg-[#FAD6DF]/50 border-[#9B1D45]/20 hover:border-[#9B1D45]'
              }`}
            >
              <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-[#9B1D45]">02</span>
              <span className="italic text-xs text-[#6E0D2C] font-serif-title font-medium">Frame 02</span>
              <span className="text-[9px] uppercase tracking-widest text-[#6E0D2C]/70 font-semibold">Carmine Rose</span>
            </div>

            <div
              onClick={() => setCurrentSlide(2)}
              className={`w-1/3 h-full flex-shrink-0 flex flex-col items-center justify-between p-3 border transition-all cursor-pointer ${
                currentSlide === 2
                  ? 'bg-[#D8E6F7] border-[#134B82] text-[#0A3158]'
                  : 'bg-[#D8E6F7]/50 border-[#134B82]/20 hover:border-[#134B82]'
              }`}
            >
              <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-[#134B82]">03</span>
              <span className="italic text-xs text-[#0A3158] font-serif-title font-medium">Frame 03</span>
              <span className="text-[9px] uppercase tracking-widest text-[#0A3158]/70 font-semibold">Prussian Blue</span>
            </div>
          </div>
        </div>

        {/* Featured Photography Slider Container with Crisp Geometric Framing */}
        <div
          id="hero-slider-frame"
          className="relative bg-white p-3 sm:p-4 border border-[#E5E0D8] shadow-[0_8px_30px_rgba(0,0,0,0.03)]"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-[#EFECE6] border border-[#E5E0D8]">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 1.01 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center brightness-[0.96]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent pointer-events-none" />

                {/* Artwork Metadata Overlays */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-8 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between text-white gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold border border-black/10"
                        style={{ backgroundColor: slide.badgeBg, color: slide.paletteColor }}
                      >
                        {slide.paletteTag}
                      </span>
                      <span className="text-[11px] text-white/80 font-light flex items-center gap-1 font-mono">
                        <Camera className="w-3 h-3" />
                        {slide.cameraInfo}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-light tracking-tight font-serif-title">
                      {slide.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 font-light mt-0.5">
                      {slide.subtitle} · {slide.author}
                    </p>
                  </div>

                  {/* Curated Recipe Action Button */}
                  <button
                    onClick={() => onNavigate('recipes')}
                    className="self-start sm:self-auto px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-[11px] uppercase tracking-widest text-white transition-all border border-white/30 flex items-center gap-1.5"
                  >
                    <Palette className="w-3.5 h-3.5" />
                    <span>View Tone Recipe</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation Buttons */}
            <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
              <button
                id="hero-slide-prev-btn"
                onClick={() =>
                  setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))
                }
                className="w-8 h-8 bg-white/80 hover:bg-white text-[#2C2C2A] flex items-center justify-center transition-all border border-[#E5E0D8]"
                aria-label="Previous artwork"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                id="hero-slide-next-btn"
                onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="w-8 h-8 bg-white/80 hover:bg-white text-[#2C2C2A] flex items-center justify-center transition-all border border-[#E5E0D8]"
                aria-label="Next artwork"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Slider Pagination Dots & Frame Indicator */}
          <div className="mt-3 flex items-center justify-between px-2 text-xs text-[#2C2C2A]/60">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1 transition-all duration-300 ${
                    currentSlide === idx ? 'w-8 bg-[#185E43]' : 'w-3 bg-[#D8D2C9] hover:bg-[#B5AEA4]'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8A8882]">
              FRAME 0{currentSlide + 1} / 0{HERO_SLIDES.length} · SAMCHEONG CURATION
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
