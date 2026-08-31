import React, { useState } from 'react';
import { Palette, Sliders, Sparkles, Copy, Check, Eye } from 'lucide-react';
import { FILM_RECIPES } from '../data/academyData';

export const FilmPresetViewer: React.FC = () => {
  const [activeRecipeIndex, setActiveRecipeIndex] = useState<number>(0);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const recipe = FILM_RECIPES[activeRecipeIndex];

  const handleCopyColor = (hex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex);
      setCopiedColor(hex);
      setTimeout(() => setCopiedColor(null), 2000);
    }
  };

  return (
    <section id="recipes" className="py-20 bg-[#FAF7F2]/40 border-t border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#185E43] font-medium mb-3">
              04. Color Recipe & Signature Tone Science
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-[#2C2C2A] tracking-tight font-serif-title">
              서일아카데미 시그니처 톤 & 컬러 레시피
            </h2>
            <p className="text-xs sm:text-sm text-[#2C2C2A]/75 mt-2 font-normal max-w-xl leading-relaxed">
              빛의 미세한 온도를 정돈하고 색채 대비를 극대화하는 서일아카데미 고유의 컬러 사이언스.
              수강생들에게 무상 제공되는 시그니처 프리셋 프로파일의 톤 커브와 컬러 하모니를 미리 살펴보세요.
            </p>
          </div>

          {/* Recipe Selector Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {FILM_RECIPES.map((r, idx) => (
              <button
                key={r.id}
                id={`recipe-tab-${r.id}`}
                onClick={() => setActiveRecipeIndex(idx)}
                className={`px-4 py-2 text-[11px] uppercase tracking-wider font-mono transition-all duration-200 border ${
                  activeRecipeIndex === idx
                    ? 'bg-[#2C2C2A] text-white border-[#2C2C2A]'
                    : 'bg-white text-[#2C2C2A]/70 border-[#E5E0D8] hover:border-[#2C2C2A]'
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>

        {/* Recipe Content Display Card with Geometric Balance Proportions */}
        <div className="bg-white p-6 sm:p-10 border border-[#E5E0D8] shadow-[0_4px_25px_rgba(0,0,0,0.02)] grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sample Image */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#EFECE6] border border-[#E5E0D8]">
              <img
                src={recipe.sampleImage}
                alt={recipe.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-white/95 p-3 border border-[#E5E0D8] flex items-center justify-between text-xs">
                <span className="font-medium text-[#2C2C2A]">{recipe.name}</span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0D4530] bg-[#D1EAE0] px-2 py-0.5 border border-[#8CCDB3]">
                  {recipe.moodTag}
                </span>
              </div>
            </div>

            {/* Swatch Strip */}
            <div className="mt-4">
              <span className="text-[10px] font-mono font-semibold text-[#8A8882] uppercase tracking-wider block mb-2">
                COLOR PALETTE SWATCHES (CLICK TO COPY HEX)
              </span>
              <div className="grid grid-cols-5 gap-2">
                {recipe.palette.map((color, i) => (
                  <button
                    key={i}
                    onClick={() => handleCopyColor(color)}
                    className="group relative h-10 transition-all border border-[#2C2C2A]/10 hover:border-[#2C2C2A] flex items-center justify-center"
                    style={{ backgroundColor: color }}
                    title={`Copy ${color}`}
                  >
                    <span className="opacity-0 group-hover:opacity-100 text-[9px] font-mono font-bold bg-black/80 text-white px-1 py-0.5 transition-opacity">
                      {copiedColor === color ? 'COPIED' : color}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Parameters & Curve Data */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FAF7F2] border border-[#E5E0D8] text-[10px] font-mono text-[#8A8882] uppercase tracking-wider mb-3">
                <Sliders className="w-3 h-3 text-[#185E43]" />
                <span>PROFILE: XMP / ICC HIGH-CONTRAST CALIBRATION GRADE</span>
              </div>

              <h3 className="text-2xl font-light text-[#2C2C2A] font-serif-title">
                {recipe.name}
              </h3>
              <p className="text-[11px] text-[#8A8882] mt-0.5 font-mono uppercase tracking-wide">
                {recipe.subtitle}
              </p>

              <p className="text-xs sm:text-sm text-[#2C2C2A]/80 mt-4 leading-relaxed bg-[#FBF9F5] p-4 border border-[#E5E0D8] font-light">
                {recipe.description}
              </p>

              {/* Technical Tone Values */}
              <div className="mt-6">
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882] block mb-3">
                  KEY COLOR GRADING PARAMETERS
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {Object.entries(recipe.toneParameters).map(([key, val]) => (
                    <div key={key} className="p-3 bg-[#FAF7F2] border border-[#E5E0D8]">
                      <span className="text-[9px] text-[#8A8882] uppercase tracking-wider block font-mono">
                        {key}
                      </span>
                      <span className="text-xs font-mono font-medium text-[#2C2C2A] mt-0.5 block">
                        {val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Note on Education Download */}
            <div className="mt-8 pt-4 border-t border-[#E5E0D8] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#2C2C2A]/70">
              <span className="flex items-center gap-1.5 text-[#185E43] font-medium">
                <Sparkles className="w-4 h-4" />
                <span>'디지털 암실' 및 '파인아트' 수강 시 전용 프리셋 번들 5종 증정</span>
              </span>
              <a
                href="#education"
                className="text-[11px] uppercase font-mono tracking-wider text-[#2C2C2A] font-medium underline underline-offset-4 hover:text-[#185E43]"
              >
                View Relevant Courses →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
