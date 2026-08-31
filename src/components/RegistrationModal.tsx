import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, User, Phone, Mail, Calendar, Sparkles } from 'lucide-react';
import { EDUCATION_CLASSES } from '../data/academyData';

interface RegistrationModalProps {
  initialClassId?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  initialClassId,
  isOpen,
  onClose,
}) => {
  const [selectedClassId, setSelectedClassId] = useState<string>(
    initialClassId || EDUCATION_CLASSES[0].id
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [experience, setExperience] = useState('입문 (카메라 기초부터 시작)');
  const [cameraGear, setCameraGear] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const currentClass =
    EDUCATION_CLASSES.find((c) => c.id === selectedClassId) || EDUCATION_CLASSES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('이름과 연락처를 입력해주세요.');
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
      id="registration-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={handleResetAndClose}
    >
      <div
        id="registration-modal-content"
        className="bg-[#FBF9F5] w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-[#E5E0D8] shadow-2xl relative p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="close-reg-modal-btn"
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 w-8 h-8 bg-white text-[#2C2C2A] flex items-center justify-center hover:bg-[#D1EAE0] transition-colors border border-[#E5E0D8]"
        >
          <X className="w-4 h-4" />
        </button>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 bg-[#D1EAE0] text-[#0D4530] flex items-center justify-center mx-auto mb-4 border border-[#8CCDB3]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-light text-[#2C2C2A] font-serif-title">
              수강 신청이 정상 접수되었습니다
            </h3>
            <p className="text-xs sm:text-sm text-[#2C2C2A]/75 max-w-md mx-auto leading-relaxed font-light">
              <strong>{name}</strong>님의 신청 내역이 서일아카데미 교무과로 안전하게 전달되었습니다.
              담당 멘토팀에서 24시간 이내에 개별 연락을 드려 일정 확정 및 수강 안내를 도와드립니다.
            </p>

            <div className="bg-white p-5 border border-[#E5E0D8] max-w-md mx-auto text-left text-xs text-[#2C2C2A] space-y-2 mt-4">
              <div className="flex justify-between border-b border-[#E5E0D8] pb-2">
                <span className="text-[#8A8882] font-mono uppercase text-[10px]">SELECTED COURSE</span>
                <span className="font-medium text-[#185E43]">{currentClass.title}</span>
              </div>
              <div className="flex justify-between border-b border-[#E5E0D8] pb-2">
                <span className="text-[#8A8882] font-mono uppercase text-[10px]">SCHEDULE</span>
                <span className="font-light">{currentClass.schedule}</span>
              </div>
              <div className="flex justify-between border-b border-[#E5E0D8] pb-2">
                <span className="text-[#8A8882] font-mono uppercase text-[10px]">TUITION</span>
                <span className="font-mono">{currentClass.tuitionDisplay}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8A8882] font-mono uppercase text-[10px]">REFERENCE CODE</span>
                <span className="font-mono text-[11px]">SEOIL-EDU-{Math.floor(100000 + Math.random() * 900000)}</span>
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
              <div className="text-[10px] uppercase font-mono tracking-[0.2em] text-[#185E43] font-semibold mb-1">
                Class Enrollment Form
              </div>
              <h2 className="text-2xl font-light text-[#2C2C2A] font-serif-title">
                서일아카데미 수강 신청서
              </h2>
              <p className="text-xs text-[#2C2C2A]/70 mt-1 font-light">
                신청서를 작성해주시면 전담 멘토팀에서 잔여석 확인 후 우선 등록을 안내해 드립니다.
              </p>
            </div>

            {/* Select Class */}
            <div>
              <label className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882] mb-1.5">
                희망 교육 과정 선택 (COURSE SELECT)
              </label>
              <select
                id="reg-class-select"
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-[#E5E0D8] text-xs text-[#2C2C2A] focus:outline-none focus:border-[#2C2C2A]"
              >
                {EDUCATION_CLASSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    [{c.badgeNumber}] {c.title} — {c.tuitionDisplay} (잔여 {c.remainingSeats}석)
                  </option>
                ))}
              </select>
            </div>

            {/* Current Class Overview Banner */}
            <div
              className="p-4 border text-xs flex items-center justify-between"
              style={{ backgroundColor: currentClass.bgColor, borderColor: '#D0DDD9' }}
            >
              <div>
                <span className="font-medium text-[#2C2C2A] block">{currentClass.title}</span>
                <span className="text-[11px] text-[#2C2C2A]/70 mt-0.5 block font-light">{currentClass.duration} · {currentClass.schedule}</span>
              </div>
              <span className="font-mono text-[#2C2C2A] text-sm shrink-0">{currentClass.tuitionDisplay}</span>
            </div>

            {/* Personal Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882] mb-1.5">
                  수강생 성함 *
                </label>
                <input
                  type="text"
                  required
                  placeholder="예: 홍길동"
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
                  placeholder="예: 010-1234-5678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#E5E0D8] text-xs text-[#2C2C2A] focus:outline-none focus:border-[#2C2C2A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882] mb-1.5">
                  이메일 주소
                </label>
                <input
                  type="email"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#E5E0D8] text-xs text-[#2C2C2A] focus:outline-none focus:border-[#2C2C2A]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882] mb-1.5">
                  사진 촬영 경험 수준
                </label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#E5E0D8] text-xs text-[#2C2C2A] focus:outline-none focus:border-[#2C2C2A]"
                >
                  <option>입문 (카메라 기초부터 시작)</option>
                  <option>초중급 (M모드 조작 가능, 구도/톤 심화 희망)</option>
                  <option>중고급 (개인 포트폴리오/전시 준비 중)</option>
                  <option>기타</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882] mb-1.5">
                보유 카메라 바디 / 렌즈 기종 (미보유 시 '대여 희망' 기재)
              </label>
              <input
                type="text"
                placeholder="예: Sony A7 IV, 35mm F1.4 / 필름 카메라 보유 등"
                value={cameraGear}
                onChange={(e) => setCameraGear(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-[#E5E0D8] text-xs text-[#2C2C2A] focus:outline-none focus:border-[#2C2C2A]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8A8882] mb-1.5">
                수강 동기 및 멘토에게 전하고 싶은 말씀 (선택)
              </label>
              <textarea
                rows={3}
                placeholder="이번 클래스를 통해 배우고 싶은 부분이나 특별히 관심 있는 사진 장르를 적어주세요."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-[#E5E0D8] text-xs text-[#2C2C2A] focus:outline-none focus:border-[#2C2C2A]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                id="submit-registration-form-btn"
                className="w-full py-4 bg-[#2C2C2A] hover:bg-[#454542] text-white text-[11px] uppercase tracking-widest font-medium transition-all flex items-center justify-center gap-2"
              >
                <span>Submit Enrollment Application</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
