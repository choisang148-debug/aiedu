import React, { useState } from 'react';
import { Image as ImageIcon, Sparkles, Calendar, MapPin, Eye, ArrowUpRight } from 'lucide-react';
import { ExhibitionItem } from '../types';
import { EXHIBITIONS_DATA } from '../data/academyData';

interface ExhibitionSectionProps {
  onOpenLightbox: (item: ExhibitionItem) => void;
  onBookVisit: (title: string) => void;
}

export const ExhibitionSection: React.FC<ExhibitionSectionProps> = ({
  onOpenLightbox,
  onBookVisit,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'current' | 'upcoming' | 'graduate' | 'archive'>('all');

  const filterTabs = [
    { id: 'all', label: '전체 전시' },
    { id: 'current', label: '현재 전시 (Now On View)' },
    { id: 'upcoming', label: '예정 전시 (Upcoming)' },
    { id: 'graduate', label: '수강생 특별전 (Graduate)' },
    { id: 'archive', label: '아카이브 (Archive)' },
  ];

  const filteredItems =
    selectedFilter === 'all'
      ? EXHIBITIONS_DATA
      : EXHIBITIONS_DATA.filter((e) => e.status === selectedFilter);

  return (
    <section id="exhibitions" className="py-20 bg-[#F4EFEA]/30 border-t border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#9B1D45] font-medium mb-3">
              02. Gallery & Curated Exhibitions
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-[#2C2C2A] tracking-tight font-serif-title">
              기획 전시 및 아카이브
            </h2>
            <p className="text-xs sm:text-sm text-[#2C2C2A]/75 mt-2 font-normal max-w-xl leading-relaxed">
              삼청동 서일 스페이스 1-2관에서 열리는 정기 기획전과 수강생 멘토십 데뷔전.
              작품을 클릭하시면 여백이 강조된 라이트박스와 작가 노트를 감상할 수 있습니다.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                id={`exhibit-filter-${tab.id}`}
                onClick={() => setSelectedFilter(tab.id as any)}
                className={`px-4 py-2 text-[11px] uppercase tracking-wider font-mono transition-all duration-200 border ${
                  selectedFilter === tab.id
                    ? 'bg-[#2C2C2A] text-white border-[#2C2C2A]'
                    : 'bg-white text-[#2C2C2A]/70 border-[#E5E0D8] hover:border-[#2C2C2A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Minimalism Modular Photo Grid with Geometric Frames */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((exhibit, idx) => {
            const isFeatured = idx === 0 && selectedFilter === 'all';
            return (
              <div
                key={exhibit.id}
                id={`exhibit-card-${exhibit.id}`}
                onClick={() => onOpenLightbox(exhibit)}
                className={`group cursor-pointer bg-white p-4 sm:p-5 border border-[#E5E0D8] hover:border-[#2C2C2A] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col justify-between ${
                  isFeatured ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  {/* Image Container with Passepartout Styling */}
                  <div
                    className={`relative w-full overflow-hidden bg-[#F6F4EF] border border-[#E5E0D8] ${
                      isFeatured ? 'aspect-[16/10]' : 'aspect-[4/5]'
                    }`}
                  >
                    <img
                      src={exhibit.coverImage}
                      alt={exhibit.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <span className="px-4 py-2 bg-white/95 text-[#2C2C2A] text-[11px] uppercase tracking-widest font-medium border border-[#E5E0D8] flex items-center gap-1.5 shadow-md">
                        <Eye className="w-3.5 h-3.5 text-[#9B1D45]" />
                        <span>View Details</span>
                      </span>
                    </div>

                    {/* Status Pill on Image */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 text-[10px] font-mono font-semibold tracking-wider uppercase bg-white/95 text-[#2C2C2A] border border-[#E5E0D8] shadow-xs">
                        {exhibit.statusLabel}
                      </span>
                    </div>
                  </div>

                  {/* Artwork Meta */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between text-[11px] text-[#8A8882] font-mono">
                      <span>{exhibit.artist} ({exhibit.artistEn})</span>
                      <span className="text-[#9B1D45] font-semibold">{exhibit.category}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-light text-[#2C2C2A] mt-1.5 font-serif-title group-hover:text-[#9B1D45] transition-colors">
                      {exhibit.title}
                    </h3>
                    <p className="text-[10px] uppercase tracking-widest text-[#8A8882] font-mono">
                      {exhibit.titleEn}
                    </p>

                    <p className="text-xs text-[#2C2C2A]/75 mt-3 line-clamp-2 leading-relaxed font-light">
                      "{exhibit.artistStatement}"
                    </p>
                  </div>
                </div>

                {/* Bottom Date & Location */}
                <div className="mt-5 pt-4 border-t border-[#E5E0D8] flex items-center justify-between text-xs text-[#2C2C2A]/70 font-mono">
                  <div className="flex items-center gap-1 text-[11px]">
                    <Calendar className="w-3.5 h-3.5 text-[#9B1D45]" />
                    <span>{exhibit.period}</span>
                  </div>
                  <span className="text-[11px] font-light text-[#8A8882]">
                    {exhibit.location.split(' ')[2] || '삼청동'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Gallery Visiting Info Strip */}
        <div className="mt-12 bg-white p-6 sm:p-8 border border-[#E5E0D8] flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#9B1D45] font-semibold">
              Samcheong Gallery Space
            </span>
            <h4 className="text-lg font-light text-[#2C2C2A] font-serif-title">
              삼청동 서일 스페이스 전시 관람 안내
            </h4>
            <p className="text-xs text-[#2C2C2A]/70 font-light">
              화—일 11:00—19:00 (월요일 휴관) · 서울시 종로구 삼청로 84-2 · 도슨트 투어 주말 14:00
            </p>
          </div>

          <button
            onClick={() => onBookVisit('삼청동 서일 스페이스 상설 및 기획전')}
            className="px-6 py-3 bg-[#FAD6DF] hover:bg-[#F5BFCF] text-[#6E0D2C] text-[11px] uppercase tracking-widest font-semibold transition-colors border border-[#F0A2B9] flex items-center gap-2 shrink-0"
          >
            <span>Book Visit</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#9B1D45]" />
          </button>
        </div>
      </div>
    </section>
  );
};
