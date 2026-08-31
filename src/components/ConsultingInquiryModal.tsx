import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, Sparkles, Calculator, UserCheck, Calendar } from 'lucide-react';
import { CONSULTING_PACKAGES, CONSULTING_OPTIONS, MENTOR_TIERS } from '../data/academyData';

interface ConsultingInquiryModalProps {
  initialData?: {
    packageId?: string;
    sessions?: number;
    selectedOptions?: string[];
    mentorId?: string;
    calculatedPrice?: number;
  };
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultingInquiryModal: React.FC<ConsultingInquiryModalProps> = ({
  initialData,
  isOpen,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [format, setFormat] = useState<'offline' | 'online'>('offline');
  const [preferredDate, setPreferredDate] = useState('');
  const [portfolioLink, setPortfolioLink] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const pkg =
    CONSULTING_PACKAGES.find((p) => p.id === initialData?.packageId) ||
    CONSULTING_PACKAGES[0];
  const mentor =
    MENTOR_TIERS.find((m) => m.id === initialData?.mentorId) || MENTOR_TIERS[0];
  const sessions = initialData?.sessions || 3;
  const price = initialData?.calculatedPrice || pkg.basePrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('성함과 연락처를 입력해주세요.');
      return;
    }
    setIsSubmitted(true);
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div
      id="consulting-inquiry-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={handleResetAndClose}
    >
      <div
        id="consulting-inquiry-modal-content"
        className="bg-[#FBF9F5] w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-[#E5E0D8] shadow-2xl relative p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="close-consulting-modal-btn"
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 w-8 h-8 bg-white text-[#2C2C2A] flex items-center justify-center hover:bg-[#D8E6F7] transition-colors border border-[#E5E0D8]"
        >
          <X className="w-4 h-4" />
        </button>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 bg-[#D8E6F7] text-[#0A3158] flex items-center justify-center mx-auto mb-4 border border-[#9CC2ED]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-light text-[#2C2C2A] font-serif-title">
              1:1 컨설팅 상담 예약이 접수되었습니다
            </h3>
            <p className="text-xs sm:text-sm text-[#2C2C2A]/75 max-w-md mx-auto leading-relaxed font-light">
              <strong>{name}</strong>님의 예약 신청 및 맞춤 견적 데이터가 성공적으로 전달되었습니다.
              수석 큐레이터가 사전 포트폴리오 검토 후 희망 일정 조율을 위해 연락드리겠습니다.
            </p>

            <div className="bg-white p-5 border border-[#E5E0D8] max-w-md mx-auto text-left text-xs text-[#2C2C2A] space-y-2 mt-4">
              <div className="flex justify-between border-b border-[#E5E0D8] pb-2">
                <span className="text-[#8A8882] font-mono uppercase text-[10px]">PACKAGE</span>
                <span className="font-medium text-[#134B82]">{pkg.title}</span>
              </div>
              <div className="flex justify-between border-b border-[#E5E0D8] pb-2">
                <span className="text-[#8A8882] font-mono uppercase text-[10px]">SESSIONS & MENTOR</span>
                <span className="font-light">{sessions}회차 · {mentor.name}</span>
              </div>
              <div className="flex justify-between border-b border-[#E5E0D8] pb-2">
                <span className="text-[#8A8882] font-mono uppercase text-[10px]">FORMAT</span>
                <span className="font-light">{format === 'offline' ? '삼청동 서일 스페이스 대면' : '온라인 화상 회의'}</span>
              </div>
              <div className="flex justify-between border-b border-[#E5E0D8] pb-2">
                <span className="text-[#8A8882] font-mono uppercase text-[10px]">ESTIMATED TOTAL</span>
                <span className="font-mono text-[#2C2C2A]">{price.toLocaleString()} KRW</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8A8882] font-mono uppercase text-[10px]">BOOKING CODE</span>
                <span className="font-mono text-[11px]">SEOIL-CON-{Math.floor(100000 + Math.random() * 900000)}</span>
              </div>
            </div>

            <button
              onClick={handleResetAndClose}
              className="mt-6 px-8 py-3 bg-[#2C2C2A] text-white text-[11px] uppercase tracking-widest font-medium hover:bg-[#454542] transition-colors"
            >
              CLOSE WINDOW
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <div className="text-[10px] uppercase font-mono tracking-[0.2em] text-[#134B82] font-semibold mb-1">
                1:1 Advisory Booking
              </div>
              <h2 className="text-2xl font-light text-[#2C2C2A] font-serif-title">
                1:1 사진 컨설팅 상담 신청
              </h2>
              <p className="text-xs text-[#2C2C2A]/70 mt-1 font-light">
                계산된 예상 견적과 함께 사전 상담 일정을 접수하시면 전담 큐레이터가 1:1로 배정됩니다.
              </p>
            </div>

            {/* Quote Summary Box */}
            <div className="p-4 bg-[#D8E6F7]/80 border border-[#9CC2ED] text-xs space-y-1.5">
              <div className="flex justify-between font-medium text-[#2C2C2A]">
                <span>{pkg.title} ({sessions}회차)</span>
                <span className="font-mono text-sm text-[#0A3158] font-bold">{price.toLocaleString()} KRW</span>
              </div>
              <p className="text-[11px] text-[#2C2C2A]/70 font-mono uppercase tracking-wider">
                ASSIGNED MENTOR: {mentor.name} ({mentor.role})
              </p>
            </div>

            {/* Consultation Format (대면 / 온라인) */}
            <div>
              <label className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882] mb-1.5">
                상담 진행 방식 (CONSULTATION FORMAT)
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormat('offline')}
                  className={`py-3 px-4 text-xs font-mono tracking-wider uppercase border transition-all text-center ${
                    format === 'offline'
                      ? 'bg-[#2C2C2A] text-white border-[#2C2C2A]'
                      : 'bg-white text-[#2C2C2A] border-[#E5E0D8] hover:bg-[#FAF7F2]'
                  }`}
                >
                  삼청동 대면 미팅
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('online')}
                  className={`py-3 px-4 text-xs font-mono tracking-wider uppercase border transition-all text-center ${
                    format === 'online'
                      ? 'bg-[#2C2C2A] text-white border-[#2C2C2A]'
                      : 'bg-white text-[#2C2C2A] border-[#E5E0D8] hover:bg-[#FAF7F2]'
                  }`}
                >
                  온라인 화상 미팅
                </button>
              </div>
            </div>

            {/* Personal Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882] mb-1.5">
                  신청자 성함 *
                </label>
                <input
                  type="text"
                  required
                  placeholder="예: 김서연"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#E5E0D8] text-xs text-[#2C2C2A] focus:outline-none focus:border-[#2C2C2A]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882] mb-1.5">
                  연락처 (휴대전화) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="예: 010-9876-5432"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#E5E0D8] text-xs text-[#2C2C2A] focus:outline-none focus:border-[#2C2C2A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882] mb-1.5">
                  이메일
                </label>
                <input
                  type="email"
                  placeholder="artist@gallery.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#E5E0D8] text-xs text-[#2C2C2A] focus:outline-none focus:border-[#2C2C2A]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882] mb-1.5">
                  희망 상담 요일 / 시간대
                </label>
                <input
                  type="text"
                  placeholder="예: 평일 오후 3시 이후 / 주말 오전"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#E5E0D8] text-xs text-[#2C2C2A] focus:outline-none focus:border-[#2C2C2A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882] mb-1.5">
                포트폴리오 링크 (인스타그램, 웹사이트, 드라이브 등)
              </label>
              <input
                type="text"
                placeholder="https://instagram.com/... 또는 Google Drive 링크"
                value={portfolioLink}
                onChange={(e) => setPortfolioLink(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-[#E5E0D8] text-xs text-[#2C2C2A] focus:outline-none focus:border-[#2C2C2A]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882] mb-1.5">
                상담 문의 내용 및 목표
              </label>
              <textarea
                rows={3}
                placeholder="현재 작업 중인 시리즈의 성격이나, 출판/전시와 관련하여 해결하고 싶은 고민을 자유롭게 적어주세요."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-[#E5E0D8] text-xs text-[#2C2C2A] focus:outline-none focus:border-[#2C2C2A]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                id="submit-consulting-form-btn"
                className="w-full py-4 bg-[#2C2C2A] hover:bg-[#454542] text-white text-[11px] uppercase tracking-widest font-medium transition-all flex items-center justify-center gap-2"
              >
                <span>Submit 1:1 Advisory Request</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
