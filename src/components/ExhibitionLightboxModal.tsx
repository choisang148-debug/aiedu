import React from 'react';
import { X, Calendar, MapPin, Camera, Sparkles, Share2, ArrowRight, BookOpen, Clock, Tag } from 'lucide-react';
import { ExhibitionItem } from '../types';

interface ExhibitionLightboxModalProps {
  exhibition: ExhibitionItem | null;
  isOpen: boolean;
  onClose: () => void;
  onBookVisit: (exhibitionTitle: string) => void;
}

export const ExhibitionLightboxModal: React.FC<ExhibitionLightboxModalProps> = ({
  exhibition,
  isOpen,
  onClose,
  onBookVisit,
}) => {
  if (!isOpen || !exhibition) return null;

  return (
    <div
      id="exhibition-lightbox-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-[#FBF9F5]/95 backdrop-blur-xl animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        id="exhibition-lightbox-content"
        className="w-full max-w-6xl max-h-[95vh] overflow-y-auto bg-white border border-[#E5E0D8] shadow-2xl relative flex flex-col lg:flex-row overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button Top Right */}
        <button
          id="close-lightbox-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 bg-white hover:bg-[#FAF7F2] text-[#2C2C2A] flex items-center justify-center transition-all border border-[#E5E0D8]"
          aria-label="Close Lightbox"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Side: Generous Pastel Matting & High-Res Artwork View */}
        <div className="lg:w-7/12 bg-[#F6F4EF] p-6 sm:p-10 md:p-14 flex items-center justify-center relative border-b lg:border-b-0 lg:border-r border-[#E5E0D8]">
          <div className="relative max-w-full max-h-[70vh] flex flex-col items-center">
            {/* Museum Style Floating Passepartout (Matte Frame) */}
            <div className="p-3 sm:p-5 bg-white border border-[#E5E0D8] shadow-sm">
              <img
                src={exhibition.coverImage}
                alt={exhibition.title}
                referrerPolicy="no-referrer"
                className="max-h-[55vh] object-contain"
              />
            </div>

            <div className="mt-4 text-center">
              <span className="text-[10px] font-mono text-[#8A8882] tracking-widest uppercase">
                {exhibition.artist} · {exhibition.details.year} · {exhibition.details.edition}
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Editorial Curatorial Details & Artist Statement */}
        <div className="lg:w-5/12 p-6 sm:p-8 md:p-10 flex flex-col justify-between overflow-y-auto bg-white">
          <div className="space-y-6">
            {/* Status & Category */}
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 text-[10px] font-mono font-bold tracking-wider uppercase bg-[#D1EAE0] text-[#0D4530] border border-[#8CCDB3]">
                {exhibition.statusLabel}
              </span>
              <span className="px-2.5 py-1 text-[10px] font-mono font-bold tracking-wider uppercase bg-[#FADCE6] text-[#780A2E] border border-[#E8A5BD]">
                {exhibition.category}
              </span>
            </div>

            {/* Title & Artist */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-light text-[#2C2C2A] tracking-tight font-serif-title leading-snug">
                {exhibition.title}
              </h2>
              <p className="text-[11px] uppercase tracking-widest text-[#8A8882] font-mono mt-1">
                {exhibition.titleEn}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-sm font-medium text-[#2C2C2A]">{exhibition.artist}</span>
                <span className="text-xs text-[#8A8882]">({exhibition.artistEn})</span>
              </div>
              {exhibition.artistBio && (
                <p className="text-xs text-[#2C2C2A]/70 mt-1 font-light">
                  {exhibition.artistBio}
                </p>
              )}
            </div>

            {/* Exhibition Period & Location */}
            <div className="bg-[#FAF7F2] p-4 border border-[#E5E0D8] space-y-2 text-xs text-[#2C2C2A]">
              <div className="flex items-center gap-2 text-[#185E43] font-semibold">
                <Calendar className="w-4 h-4 shrink-0" />
                <span className="font-medium">{exhibition.period}</span>
              </div>
              <div className="flex items-center gap-2 text-[#8A8882]">
                <MapPin className="w-4 h-4 shrink-0" />
                <span className="font-light">{exhibition.location} · {exhibition.exhibitionRoom}</span>
              </div>
              <div className="flex items-center gap-2 text-[#8A8882]">
                <Clock className="w-4 h-4 shrink-0" />
                <span className="font-light">{exhibition.galleryHours} (관람료: {exhibition.entryFee})</span>
              </div>
            </div>

            {/* Artist Statement (작가 노트) */}
            <div>
              <span className="text-[10px] font-mono font-semibold tracking-widest uppercase text-[#8A8882] block mb-2">
                ARTIST STATEMENT (작가 노트)
              </span>
              <blockquote className="text-xs sm:text-sm text-[#2C2C2A]/85 italic leading-relaxed pl-4 border-l-2 border-[#185E43] py-1 bg-[#FBF9F5] p-3 font-serif">
                "{exhibition.artistStatement}"
              </blockquote>
            </div>

            {/* Curator's Note */}
            <div>
              <span className="text-[10px] font-mono font-semibold tracking-widest uppercase text-[#8A8882] block mb-1">
                CURATION INSIGHT
              </span>
              <p className="text-xs text-[#2C2C2A]/80 leading-relaxed font-light">
                {exhibition.curatorNote}
              </p>
            </div>

            {/* Photographic Specs (촬영 및 프린트 상세) */}
            <div className="border-t border-[#E5E0D8] pt-4">
              <span className="text-[10px] font-mono font-semibold tracking-widest uppercase text-[#8A8882] block mb-3">
                ARTWORK TECHNICAL DATA
              </span>
              <div className="grid grid-cols-2 gap-2.5 text-[11px] text-[#2C2C2A]/80">
                <div className="p-2 bg-[#F6F4EF] border border-[#E5E0D8]">
                  <span className="text-[#8A8882] block font-mono text-[10px] uppercase">CAMERA</span>
                  <span className="font-medium">{exhibition.details.camera}</span>
                </div>
                <div className="p-2 bg-[#F6F4EF] border border-[#E5E0D8]">
                  <span className="text-[#8A8882] block font-mono text-[10px] uppercase">LENS</span>
                  <span className="font-medium">{exhibition.details.lens}</span>
                </div>
                <div className="p-2 bg-[#F6F4EF] border border-[#E5E0D8]">
                  <span className="text-[#8A8882] block font-mono text-[10px] uppercase">FILM / SENSOR</span>
                  <span className="font-medium">{exhibition.details.filmOrSensor}</span>
                </div>
                <div className="p-2 bg-[#F6F4EF] border border-[#E5E0D8]">
                  <span className="text-[#8A8882] block font-mono text-[10px] uppercase">SPECS & EDITION</span>
                  <span className="font-medium">{exhibition.details.dimensions} ({exhibition.details.edition})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-8 pt-4 border-t border-[#E5E0D8] flex flex-col sm:flex-row gap-2.5">
            <button
              id="lightbox-book-visit-btn"
              onClick={() => {
                onClose();
                onBookVisit(exhibition.title);
              }}
              className="flex-1 py-3 px-4 bg-[#2C2C2A] hover:bg-[#454542] text-white text-[11px] font-mono uppercase tracking-widest font-medium transition-colors flex items-center justify-center gap-2"
            >
              <span>BOOK VISIT APPOINTMENT</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href);
                  alert('전시 정보 링크가 클립보드에 복사되었습니다.');
                }
              }}
              className="py-3 px-4 border border-[#D8D2C9] hover:bg-[#F4EFEA] text-[#2C2C2A] text-[11px] font-mono uppercase tracking-wider font-medium transition-colors flex items-center justify-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5 text-[#8A8882]" />
              <span>SHARE</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
