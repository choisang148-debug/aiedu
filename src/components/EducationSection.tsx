import React, { useState } from 'react';
import { BookOpen, Calendar, Clock, User, ArrowUpRight, CheckCircle2, Sparkles, Filter, ChevronRight } from 'lucide-react';
import { EducationClass } from '../types';
import { EDUCATION_CLASSES } from '../data/academyData';

interface EducationSectionProps {
  onSelectClassForCurriculum: (c: EducationClass) => void;
  onApplyForClass: (classId: string) => void;
}

export const EducationSection: React.FC<EducationSectionProps> = ({
  onSelectClassForCurriculum,
  onApplyForClass,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  const levels = [
    { id: 'all', label: '전체 클래스' },
    { id: '입문 (Beginner)', label: '입문 (Beginner)' },
    { id: '중급 (Intermediate)', label: '중급 (Intermediate)' },
    { id: '심화/마스터 (Advanced)', label: '심화/마스터 (Advanced)' },
  ];

  const filteredClasses =
    selectedLevel === 'all'
      ? EDUCATION_CLASSES
      : EDUCATION_CLASSES.filter((c) => c.level === selectedLevel);

  return (
    <section id="education" className="py-20 border-t border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#185E43] font-medium mb-3">
              01. Curriculum & Education Programs
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-[#2C2C2A] tracking-tight font-serif-title">
              사진 교육 커리큘럼
            </h2>
            <p className="text-xs sm:text-sm text-[#2C2C2A]/75 mt-2 font-normal max-w-xl leading-relaxed">
              기초 메커니즘부터 현대 파인아트 담론, 디지털 컬러 사이언스, 1:1 작가 멘토십까지.
              소수 정예 6~8인으로 구성된 세심한 밀착 교육을 제공합니다.
            </p>
          </div>

          {/* Level Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {levels.map((lvl) => (
              <button
                key={lvl.id}
                id={`edu-filter-${lvl.id}`}
                onClick={() => setSelectedLevel(lvl.id)}
                className={`px-4 py-2 text-[11px] uppercase tracking-wider font-mono transition-all duration-200 border ${
                  selectedLevel === lvl.id
                    ? 'bg-[#2C2C2A] text-white border-[#2C2C2A]'
                    : 'bg-white text-[#2C2C2A]/70 border-[#E5E0D8] hover:border-[#2C2C2A]'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        </div>

        {/* 5 Pastel Block Cards Grid with Geometric Balance Structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClasses.map((item, idx) => {
            const isWide = idx === 4 && filteredClasses.length >= 5;
            return (
              <div
                key={item.id}
                id={`edu-card-${item.id}`}
                className={`group p-6 sm:p-7 border border-[#E5E0D8] transition-all duration-300 hover:border-[#2C2C2A] hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col justify-between ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
                style={{
                  backgroundColor: item.bgColor,
                }}
              >
                <div>
                  {/* Top Meta Badges */}
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-black/5">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[10px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 bg-white border border-[#E5E0D8]"
                        style={{ color: item.badgeTextColor }}
                      >
                        {item.badgeNumber}
                      </span>
                      <span className="text-[10px] font-mono font-medium tracking-wider text-[#2C2C2A]/80 uppercase">
                        {item.tag}
                      </span>
                    </div>

                    <span className="text-[10px] font-mono font-semibold tracking-wider uppercase px-2 py-0.5 bg-white text-[#0D4530] border border-[#8CCDB3]">
                      SEATS: {item.remainingSeats}/{item.capacity}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-light text-[#2C2C2A] font-serif-title group-hover:text-black transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[10px] uppercase tracking-widest text-[#2C2C2A]/70 font-mono mt-0.5">
                    {item.titleEn}
                  </p>
                  <p className="text-xs font-normal text-[#2C2C2A]/85 mt-3 leading-relaxed">
                    {item.shortDesc}
                  </p>

                  {/* Highlights Box */}
                  <div className="mt-5 space-y-2 text-xs text-[#2C2C2A]/85 bg-white/80 p-3.5 border border-black/5">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#185E43]" />
                      <span>{item.duration} · {item.schedule}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-[#185E43]" />
                      <span>멘토: {item.instructor.name} ({item.instructor.role})</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Pricing & Geometric Action Buttons */}
                <div className="mt-6 pt-4 border-t border-black/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-[#8A8882] uppercase tracking-wider block font-mono">TUITION FEE</span>
                    <span className="text-lg font-light text-[#2C2C2A]">
                      {item.tuitionDisplay}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      id={`view-curriculum-btn-${item.id}`}
                      onClick={() => onSelectClassForCurriculum(item)}
                      className="px-3.5 py-2 text-[11px] uppercase tracking-wider font-medium bg-white text-[#2C2C2A] border border-[#D8D2C9] hover:border-[#2C2C2A] transition-all flex items-center gap-1"
                    >
                      <span>Syllabus</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      id={`apply-class-btn-${item.id}`}
                      onClick={() => onApplyForClass(item.id)}
                      className="px-4 py-2 text-[11px] uppercase tracking-wider font-medium bg-[#2C2C2A] hover:bg-[#454542] text-white transition-all flex items-center gap-1.5"
                    >
                      <span>Enroll</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Academy Benefits Strip with Geometric 3-Grid */}
        <div className="mt-12 bg-white p-6 sm:p-8 border border-[#E5E0D8] grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <div className="w-10 h-10 bg-[#D1EAE0] border border-[#8CCDB3] flex items-center justify-center text-[#0D4530] shrink-0 font-mono text-sm font-bold">
              01
            </div>
            <div>
              <h4 className="text-sm font-medium text-[#2C2C2A]">소수 정예 피드백</h4>
              <p className="text-xs text-[#2C2C2A]/70 mt-1 leading-relaxed font-light">
                클래스당 최대 6~8인으로 제한하여 모든 수강생의 과제를 1:1로 정밀 크리틱합니다.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <div className="w-10 h-10 bg-[#FAD6DF] border border-[#F0A2B9] flex items-center justify-center text-[#6E0D2C] shrink-0 font-mono text-sm font-bold">
              02
            </div>
            <div>
              <h4 className="text-sm font-medium text-[#2C2C2A]">삼청동 갤러리 전시 기회</h4>
              <p className="text-xs text-[#2C2C2A]/70 mt-1 leading-relaxed font-light">
                수료 시 서일 스페이스 기획 연계 단체전 및 공식 도록 아카이빙 혜택을 제공합니다.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <div className="w-10 h-10 bg-[#D8E6F7] border border-[#9CC2ED] flex items-center justify-center text-[#0A3158] shrink-0 font-mono text-sm font-bold">
              03
            </div>
            <div>
              <h4 className="text-sm font-medium text-[#2C2C2A]">파인아트 암실 & 랩 무료 이용</h4>
              <p className="text-xs text-[#2C2C2A]/70 mt-1 leading-relaxed font-light">
                수강 기간 동안 캘리브레이션 랩 및 암실 시설을 사전 예약 후 자유롭게 이용할 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
