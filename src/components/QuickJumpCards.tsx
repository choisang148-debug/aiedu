import React from 'react';
import { ArrowUpRight, BookOpen, Image, Sparkles } from 'lucide-react';

interface QuickJumpCardsProps {
  onNavigate: (sectionId: string) => void;
}

export const QuickJumpCards: React.FC<QuickJumpCardsProps> = ({ onNavigate }) => {
  const cards = [
    {
      id: 'education',
      badge: '01. Class',
      badgeColor: 'text-[#5A7869]',
      title: '사진 교육',
      titleEn: 'Photography Education',
      desc: '기초 메커니즘부터 정예 작가 멘토십까지, 파스텔 감성의 커리큘럼.',
      bgColor: 'bg-[#E2ECE9]/50 hover:bg-[#E2ECE9]',
      borderColor: 'border-[#CBDCD6]',
      icon: BookOpen,
      iconColor: 'text-[#5A7869]',
      highlight: '5대 정규 클래스 · 소수 정예 6~8인',
    },
    {
      id: 'exhibitions',
      badge: '02. Gallery',
      badgeColor: 'text-[#8C6877]',
      title: '기획 전시',
      titleEn: 'Curated Exhibitions',
      desc: '삼청동 서일 스페이스의 현재 기획전 및 디지털 라이트박스 아카이브.',
      bgColor: 'bg-[#F3E8EE]/50 hover:bg-[#F3E8EE]',
      borderColor: 'border-[#E5D2DC]',
      icon: Image,
      iconColor: 'text-[#8C6877]',
      highlight: '현재 전시 2건 · 수강생 특별전 아카이브',
    },
    {
      id: 'consulting',
      badge: '03. Advisory',
      badgeColor: 'text-[#5C738E]',
      title: '사진 컨설팅',
      titleEn: '1:1 Visual Advisory',
      desc: '1:1 작가 데뷔, 도록 출판, 스튜디오 디렉팅 맞춤 솔루션.',
      bgColor: 'bg-[#E8EEF5]/50 hover:bg-[#E8EEF5]',
      borderColor: 'border-[#D5E1ED]',
      icon: Sparkles,
      iconColor: 'text-[#5C738E]',
      highlight: '실시간 견적 계산기 · 1:1 맞춤 견적',
    },
  ];

  return (
    <section id="quick-jump-cards-section" className="py-12 border-b border-[#E5E0D8] bg-[#FAF7F2]/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                id={`quick-card-${card.id}`}
                onClick={() => onNavigate(card.id)}
                className={`group cursor-pointer p-6 sm:p-8 transition-all duration-300 border ${card.bgColor} ${card.borderColor} flex flex-col justify-between hover:border-[#2C2C2A]/60 shadow-[0_2px_10px_rgba(0,0,0,0.02)]`}
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-black/5">
                    <span className={`text-[10px] uppercase tracking-[0.2em] font-mono font-semibold ${card.badgeColor}`}>
                      {card.badge}
                    </span>
                    <div className="w-7 h-7 bg-white/90 border border-[#E5E0D8] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className={`w-3.5 h-3.5 ${card.iconColor}`} />
                    </div>
                  </div>

                  <h3 className="text-2xl font-light mt-4 text-[#2C2C2A] font-serif-title">
                    {card.title}
                  </h3>
                  <p className="text-[10px] uppercase tracking-widest text-[#8A8882] mt-0.5 font-mono">
                    {card.titleEn}
                  </p>

                  <p className="text-xs sm:text-sm text-[#2C2C2A]/80 mt-4 leading-relaxed font-normal">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-black/5 flex items-center justify-between text-xs text-[#2C2C2A]/70">
                  <span className="text-[11px] font-light text-[#8A8882]">{card.highlight}</span>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#2C2C2A] flex items-center gap-1 group-hover:text-[#5A7869] transition-colors">
                    <span>EXPLORE</span>
                    <span className="font-mono text-xs">→</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
