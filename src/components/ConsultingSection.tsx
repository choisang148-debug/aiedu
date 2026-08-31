import React, { useState, useMemo } from 'react';
import { Sparkles, Calculator, CheckCircle2, ArrowRight, UserCheck, Sliders, Shield, BookOpen, Layers, Award } from 'lucide-react';
import { CONSULTING_PACKAGES, CONSULTING_OPTIONS, MENTOR_TIERS } from '../data/academyData';
import { ConsultingPackage } from '../types';

interface ConsultingSectionProps {
  onOpenConsultingInquiry: (initialData?: {
    packageId?: string;
    sessions?: number;
    selectedOptions?: string[];
    mentorId?: string;
    calculatedPrice?: number;
  }) => void;
}

export const ConsultingSection: React.FC<ConsultingSectionProps> = ({
  onOpenConsultingInquiry,
}) => {
  // Estimator States
  const [selectedPackageId, setSelectedPackageId] = useState<string>('consult-01');
  const [sessionsCount, setSessionsCount] = useState<number>(3);
  const [selectedScopeIds, setSelectedScopeIds] = useState<string[]>([
    'opt-critique',
    'opt-statement',
  ]);
  const [selectedMentorId, setSelectedMentorId] = useState<string>('curator');
  const [isUrgent, setIsUrgent] = useState<boolean>(false);

  // Toggle scope options
  const handleToggleScope = (id: string) => {
    setSelectedScopeIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Calculation logic
  const { baseFee, optionsFee, mentorMultiplier, discountRate, discountAmount, totalFee } =
    useMemo(() => {
      // Base per session is ~120,000 KRW
      const sessionBase = sessionsCount * 110000;

      // Sum of selected additional options
      const optionsTotal = selectedScopeIds.reduce((sum, optId) => {
        const found = CONSULTING_OPTIONS.find((o) => o.id === optId);
        return sum + (found ? found.price : 0);
      }, 0);

      // Mentor tier
      const mentor = MENTOR_TIERS.find((m) => m.id === selectedMentorId) || MENTOR_TIERS[0];
      const mult = mentor.multiplier;

      const subtotal = (sessionBase + optionsTotal) * mult * (isUrgent ? 1.15 : 1.0);

      // Volume discount
      let discount = 0;
      if (sessionsCount >= 10) {
        discount = 0.15;
      } else if (sessionsCount >= 6) {
        discount = 0.1;
      } else if (sessionsCount >= 4) {
        discount = 0.05;
      }

      const discAmount = Math.round(subtotal * discount);
      const finalPrice = Math.round(subtotal - discAmount);

      return {
        baseFee: sessionBase,
        optionsFee: optionsTotal,
        mentorMultiplier: mult,
        discountRate: Math.round(discount * 100),
        discountAmount: discAmount,
        totalFee: finalPrice,
      };
    }, [sessionsCount, selectedScopeIds, selectedMentorId, isUrgent]);

  const selectedPkg = CONSULTING_PACKAGES.find((p) => p.id === selectedPackageId);

  return (
    <section id="consulting" className="py-20 border-t border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#134B82] font-medium mb-3">
            03. Advisory & 1:1 Directing
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-[#2C2C2A] tracking-tight font-serif-title">
            사진 컨설팅 & 맞춤 솔루션
          </h2>
          <p className="text-xs sm:text-sm text-[#2C2C2A]/75 mt-2 font-normal leading-relaxed">
            나만의 고유한 시각을 작가적 브랜드와 완성도 높은 결과물로 전환합니다.
            작가 데뷔 포트폴리오 크리틱, 파인아트 도록 출판, 스튜디오 톤앤매너 디렉팅까지 전문 큐레이터팀이 함께합니다.
          </p>
        </div>

        {/* 3 Main Consulting Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {CONSULTING_PACKAGES.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;
            return (
              <div
                key={pkg.id}
                id={`consult-pkg-${pkg.id}`}
                onClick={() => {
                  setSelectedPackageId(pkg.id);
                  if (pkg.id === 'consult-01') setSessionsCount(3);
                  if (pkg.id === 'consult-02') setSessionsCount(4);
                  if (pkg.id === 'consult-03') setSessionsCount(5);
                }}
                className={`cursor-pointer p-7 transition-all duration-300 border flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#2C2C2A] shadow-md -translate-y-1'
                    : 'border-[#E5E0D8] hover:border-[#2C2C2A]/50'
                }`}
                style={{ backgroundColor: pkg.bgColor }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-black/5">
                    <span
                      className="text-[10px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 bg-white border border-[#E5E0D8]"
                      style={{ color: pkg.badgeTextColor }}
                    >
                      {pkg.badgeNumber}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#2C2C2A]/70 font-medium">
                      {pkg.leadTime}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-light text-[#2C2C2A] font-serif-title">
                    {pkg.title}
                  </h3>
                  <p className="text-[10px] uppercase tracking-widest text-[#2C2C2A]/70 font-mono mt-0.5">
                    {pkg.titleEn}
                  </p>

                  <p className="text-xs text-[#2C2C2A]/85 mt-3 leading-relaxed font-normal">
                    {pkg.description}
                  </p>

                  {/* Deliverables List */}
                  <div className="mt-5 space-y-1.5 pt-4 border-t border-black/10">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#134B82] block mb-2">
                      KEY DELIVERABLES
                    </span>
                    {pkg.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#2C2C2A]/85">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#134B82] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#8A8882] uppercase tracking-wider block font-mono">PACKAGE FEE</span>
                    <span className="text-base font-light text-[#2C2C2A]">
                      {pkg.basePriceDisplay}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenConsultingInquiry({ packageId: pkg.id });
                    }}
                    className="px-4 py-2 bg-[#2C2C2A] hover:bg-[#454542] text-white text-[11px] uppercase tracking-wider font-medium transition-colors"
                  >
                    Select
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Real-Time Cost Estimator with Geometric Balance Layout */}
        <div
          id="consulting-estimator-box"
          className="bg-white p-6 sm:p-10 border border-[#E5E0D8] shadow-[0_4px_25px_rgba(0,0,0,0.02)]"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-[#E5E0D8] gap-4">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#134B82] font-semibold mb-1">
                Interactive Advisory Cost Estimator
              </div>
              <h3 className="text-2xl font-light text-[#2C2C2A] font-serif-title">
                실시간 컨설팅 예상 견적 계산기
              </h3>
              <p className="text-xs sm:text-sm text-[#2C2C2A]/70 mt-1 font-light">
                회차 수와 필요한 지원 항목, 전담 멘토를 선택하시면 예상 견적이 실시간으로 계산됩니다.
              </p>
            </div>

            {discountRate > 0 && (
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D1EAE0] text-[#0D4530] text-xs font-mono font-semibold border border-[#8CCDB3] self-start md:self-auto">
                <Sparkles className="w-4 h-4 text-[#185E43]" />
                <span>다회차 패키지 {discountRate}% 특별 지원 혜택 적용 중</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
            {/* Left Controls: Sliders & Checkboxes */}
            <div className="lg:col-span-7 space-y-8">
              {/* 1. Slider Bar for Session Count */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs uppercase tracking-wider font-mono font-semibold text-[#2C2C2A] flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-[#134B82]" />
                    <span>01. 컨설팅 진행 회차 (SESSIONS)</span>
                  </label>
                  <span className="text-xs font-mono font-semibold text-[#0A3158] bg-[#D8E6F7] px-3 py-1 border border-[#9CC2ED]">
                    {sessionsCount} SESSIONS (회당 90~120분)
                  </span>
                </div>

                {/* Range Input Slider with Crisp Track */}
                <input
                  type="range"
                  id="sessions-slider"
                  min="1"
                  max="12"
                  step="1"
                  value={sessionsCount}
                  onChange={(e) => setSessionsCount(parseInt(e.target.value))}
                  className="w-full h-2 bg-[#D8E6F7] appearance-none cursor-pointer accent-[#134B82]"
                />

                <div className="flex justify-between text-[10px] text-[#8A8882] mt-2 font-mono">
                  <span>1회 (원포인트 크리틱)</span>
                  <span>4회 (기본 시리즈)</span>
                  <span>8회 (전시 완성)</span>
                  <span>12회 (올인원)</span>
                </div>
              </div>

              {/* 2. Mentor Tier Selection */}
              <div>
                <label className="text-xs uppercase tracking-wider font-mono font-semibold text-[#2C2C2A] block mb-3">
                  02. 전담 멘토 디렉터 선택
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {MENTOR_TIERS.map((m) => {
                    const isMSelected = selectedMentorId === m.id;
                    return (
                      <div
                        key={m.id}
                        onClick={() => setSelectedMentorId(m.id)}
                        className={`cursor-pointer p-3.5 border transition-all text-left ${
                          isMSelected
                            ? 'bg-[#D8E6F7] border-[#134B82] text-[#0A3158]'
                            : 'bg-[#FAF7F2] border-[#E5E0D8] hover:bg-white text-[#2C2C2A]/80'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-semibold text-[#0A3158] bg-white px-2 py-0.5 border border-[#9CC2ED]">
                            {m.badge}
                          </span>
                        </div>
                        <h4 className="text-xs font-semibold text-[#2C2C2A] mt-2">{m.name}</h4>
                        <p className="text-[11px] text-[#8A8882]">{m.role}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3. Scope & Add-on Checkboxes */}
              <div>
                <label className="text-xs uppercase tracking-wider font-mono font-semibold text-[#2C2C2A] block mb-3">
                  03. 맞춤 지원 범위 및 옵션 (복수 선택)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CONSULTING_OPTIONS.map((opt) => {
                    const isChecked = selectedScopeIds.includes(opt.id);
                    return (
                      <div
                        key={opt.id}
                        onClick={() => handleToggleScope(opt.id)}
                        className={`cursor-pointer p-3.5 border transition-all flex items-start gap-3 ${
                          isChecked
                            ? 'bg-[#FBF9F5] border-[#2C2C2A]'
                            : 'bg-white border-[#E5E0D8] hover:border-[#D8D2C9]'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 mt-0.5 flex items-center justify-center border transition-colors ${
                            isChecked
                              ? 'bg-[#2C2C2A] border-[#2C2C2A] text-white'
                              : 'border-[#D8D2C9] bg-white'
                          }`}
                        >
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-[#2C2C2A]">
                              {opt.name}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#8A8882] mt-0.5 font-light">{opt.desc}</p>
                          <span className="text-[11px] font-mono font-semibold text-[#185E43] mt-1 block">
                            +{opt.price.toLocaleString()} KRW
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Card: Live Quote Breakdown & Instant Booking CTA */}
            <div className="lg:col-span-5 bg-[#FAF7F2] p-6 sm:p-8 border border-[#E5E0D8] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D8]">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882]">
                    QUOTE SUMMARY
                  </span>
                  <span className="text-[10px] font-mono font-semibold text-[#134B82]">VAT INCLUDED</span>
                </div>

                {/* Itemized list */}
                <div className="space-y-3.5 mt-5 text-xs text-[#2C2C2A]">
                  <div className="flex justify-between">
                    <span className="text-[#8A8882]">
                      기본 {sessionsCount}회 컨설팅 ({sessionsCount * 110000}원)
                    </span>
                    <span className="font-mono">
                      {(sessionsCount * 110000).toLocaleString()}원
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#8A8882]">
                      선택 옵션 {selectedScopeIds.length}개
                    </span>
                    <span className="font-mono">+{optionsFee.toLocaleString()}원</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#8A8882]">
                      멘토 배정 계수 ({MENTOR_TIERS.find((m) => m.id === selectedMentorId)?.name})
                    </span>
                    <span className="font-mono">×{mentorMultiplier}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#0D4530] font-mono font-medium bg-[#D1EAE0] p-2 border border-[#8CCDB3]">
                      <span>다회차 패키지 지원 ({discountRate}%)</span>
                      <span>-{discountAmount.toLocaleString()}원</span>
                    </div>
                  )}
                </div>

                <div className="h-[1px] w-full bg-[#E5E0D8] my-6"></div>

                {/* Total Price Display */}
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#8A8882] block">ESTIMATED ADVISORY FEE</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl sm:text-4xl font-light text-[#2C2C2A] font-serif-title">
                      {totalFee.toLocaleString()}
                    </span>
                    <span className="text-xs font-mono text-[#8A8882]">KRW</span>
                  </div>
                  <p className="text-[10px] text-[#8A8882] mt-1 font-light">
                    * 정밀 상담 후 세부 일정 및 지원 항목에 따라 최종 확정됩니다.
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8">
                <button
                  id="book-consulting-with-estimate-btn"
                  onClick={() =>
                    onOpenConsultingInquiry({
                      packageId: selectedPackageId,
                      sessions: sessionsCount,
                      selectedOptions: selectedScopeIds,
                      mentorId: selectedMentorId,
                      calculatedPrice: totalFee,
                    })
                  }
                  className="w-full py-4 bg-[#2C2C2A] hover:bg-[#454542] text-white text-[11px] uppercase tracking-widest font-medium transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Book Consultation With Quote</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <p className="text-center text-[10px] font-mono text-[#8A8882] mt-3 uppercase tracking-wider">
                  Samcheong Studio On-Site or Online Video Meeting
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
