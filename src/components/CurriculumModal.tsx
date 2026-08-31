import React from 'react';
import { X, Calendar, Clock, User, CheckCircle2, Award, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { EducationClass } from '../types';

interface CurriculumModalProps {
  educationClass: EducationClass | null;
  isOpen: boolean;
  onClose: () => void;
  onApply: (classId: string) => void;
}

export const CurriculumModal: React.FC<CurriculumModalProps> = ({
  educationClass,
  isOpen,
  onClose,
  onApply,
}) => {
  if (!isOpen || !educationClass) return null;

  return (
    <div
      id="curriculum-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="curriculum-modal-content"
        className="bg-[#FBF9F5] w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-[#E5E0D8] shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div
          className="p-6 sm:p-8 border-b border-[#E5E0D8]"
          style={{ backgroundColor: educationClass.bgColor }}
        >
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/80 text-[10px] font-mono font-medium tracking-widest uppercase text-[#2C2C2A] border border-[#CBDCD6]">
              <span>{educationClass.badgeNumber}</span>
              <span>·</span>
              <span>{educationClass.tag}</span>
            </div>
            <button
              id="close-curriculum-modal-btn"
              onClick={onClose}
              className="w-8 h-8 bg-white/90 hover:bg-white text-[#2C2C2A] flex items-center justify-center transition-colors border border-[#CBDCD6]"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h2 className="text-2xl sm:text-3xl font-light text-[#2C2C2A] mt-4 font-serif-title">
            {educationClass.title}
          </h2>
          <p className="text-[11px] uppercase tracking-widest text-[#2C2C2A]/70 mt-1 font-mono">
            {educationClass.titleEn}
          </p>
          <p className="text-xs sm:text-sm text-[#2C2C2A]/85 mt-3 leading-relaxed font-light">
            {educationClass.fullDesc}
          </p>

          {/* Quick Meta Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-[#CBDCD6] text-xs text-[#2C2C2A]">
            <div className="bg-white/70 p-3 border border-[#CBDCD6]/60">
              <span className="text-[#8A8882] block text-[10px] font-mono uppercase tracking-wider">PERIOD</span>
              <span className="font-medium mt-0.5 block">{educationClass.duration}</span>
            </div>
            <div className="bg-white/70 p-3 border border-[#CBDCD6]/60">
              <span className="text-[#8A8882] block text-[10px] font-mono uppercase tracking-wider">SCHEDULE</span>
              <span className="font-medium mt-0.5 block">{educationClass.schedule}</span>
            </div>
            <div className="bg-white/70 p-3 border border-[#CBDCD6]/60">
              <span className="text-[#8A8882] block text-[10px] font-mono uppercase tracking-wider">CAPACITY</span>
              <span className="font-semibold mt-0.5 block text-[#185E43]">
                최대 {educationClass.capacity}명 (잔여 {educationClass.remainingSeats}석)
              </span>
            </div>
            <div className="bg-white/70 p-3 border border-[#CBDCD6]/60">
              <span className="text-[#8A8882] block text-[10px] font-mono uppercase tracking-wider">TUITION</span>
              <span className="font-mono mt-0.5 block text-[#2C2C2A]">
                {educationClass.tuitionDisplay}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Instructor & Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Instructor Profile */}
            <div className="bg-white p-5 border border-[#E5E0D8]">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A8882] block mb-3 font-semibold">
                LEAD MENTOR
              </span>
              <div className="flex items-center gap-3">
                <img
                  src={educationClass.instructor.avatar}
                  alt={educationClass.instructor.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 object-cover border border-[#E5E0D8]"
                />
                <div>
                  <h4 className="text-sm font-medium text-[#2C2C2A]">
                    {educationClass.instructor.name}
                  </h4>
                  <p className="text-[11px] text-[#185E43] font-mono font-semibold">
                    {educationClass.instructor.role}
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#2C2C2A]/75 mt-3 leading-relaxed font-light">
                {educationClass.instructor.bio}
              </p>
            </div>

            {/* Class Highlights */}
            <div className="md:col-span-2 bg-white p-5 border border-[#E5E0D8]">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A8882] block mb-3 font-semibold">
                COURSE HIGHLIGHTS & BENEFITS
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {educationClass.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#2C2C2A]/85 font-light">
                    <CheckCircle2 className="w-4 h-4 text-[#185E43] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Week-by-Week Syllabus Timeline */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-light text-[#2C2C2A] font-serif-title flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#185E43]" />
                주차별 상세 커리큘럼
              </h3>
              <span className="text-[11px] font-mono text-[#8A8882]">TOTAL {educationClass.curriculum.length} WEEKS</span>
            </div>

            <div className="space-y-3">
              {educationClass.curriculum.map((weekItem) => (
                <div
                  key={weekItem.week}
                  className="p-4 bg-white border border-[#E5E0D8] hover:border-[#CBDCD6] transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 bg-[#D1EAE0] text-[#0D4530] text-[11px] font-mono font-bold flex items-center justify-center border border-[#8CCDB3]">
                        {weekItem.week}
                      </span>
                      <h4 className="text-sm font-medium text-[#2C2C2A]">
                        {weekItem.title}
                      </h4>
                    </div>
                    <span className="text-xs text-[#185E43] font-semibold pl-8 sm:pl-0 font-mono text-[11px]">
                      FOCUS: {weekItem.focus}
                    </span>
                  </div>
                  <p className="text-xs text-[#2C2C2A]/75 mt-2 pl-8 leading-relaxed font-light">
                    {weekItem.description}
                  </p>
                  <div className="mt-2.5 pl-8 text-[11px] text-[#780A2E] bg-[#FADCE6] p-2 border border-[#E8A5BD] flex items-center gap-1.5 font-medium">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>실습 과제: {weekItem.practicalWork}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Equipment & Preparation */}
          <div className="bg-[#FAF7F2] p-5 border border-[#E5E0D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A8882] font-semibold block">
                STUDIO GEAR & EQUIPMENT PROVIDED
              </span>
              <p className="text-xs text-[#2C2C2A]/80 mt-1 font-light">
                {educationClass.equipmentProvided.join(' · ')}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#185E43] font-semibold shrink-0 font-mono text-[11px]">
              <ShieldCheck className="w-4 h-4" />
              <span>LIMITED ENROLLMENT</span>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-6 bg-white border-t border-[#E5E0D8] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono text-[#8A8882]">TUITION (INCL. VAT)</span>
            <p className="text-sm font-medium text-[#2C2C2A]">
              수강료 <span className="text-base font-mono font-bold text-[#185E43]">{educationClass.tuitionDisplay}</span>
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-5 py-2.5 border border-[#D8D2C9] text-[11px] font-mono uppercase tracking-wider font-medium text-[#2C2C2A] hover:bg-[#F4EFEA] transition-colors"
            >
              CLOSE
            </button>
            <button
              id="curriculum-apply-now-btn"
              onClick={() => {
                onClose();
                onApply(educationClass.id);
              }}
              className="flex-1 sm:flex-none px-6 py-2.5 bg-[#2C2C2A] hover:bg-[#454542] text-[11px] font-mono uppercase tracking-widest font-medium text-white transition-all flex items-center justify-center gap-2"
            >
              <span>ENROLL NOW</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
