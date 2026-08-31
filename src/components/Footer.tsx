import React, { useState } from 'react';
import { ArrowUpRight, Instagram, Mail, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail('');
        setSubscribed(false);
      }, 4000);
    }
  };

  return (
    <footer id="main-footer" className="bg-[#FAF7F2] border-t border-[#E5E0D8] pt-16 pb-12 text-[#2C2C2A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E5E0D8]">
          {/* Brand & Manifesto */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#5A7869]"></span>
              <span className="font-display tracking-[0.22em] text-xl font-light uppercase text-[#2C2C2A]">
                SEOIL ACADEMY
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#2C2C2A]/70 leading-relaxed max-w-sm font-normal">
              서일아카데미는 정적인 파스텔 톤과 덜어냄의 미학을 통해 고유한 시각적 감각을 일깨우는 사진 예술 교육 기관 및 삼청동 기획 갤러리입니다.
            </p>
            <div className="text-xs text-[#8A8882] pt-2">
              <p>삼청동 서일 스페이스 · 현대미술관 인근</p>
              <p className="mt-0.5">화—일 11:00 — 19:00 (월요일 휴관)</p>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-2 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8A8882] block">
              Program
            </span>
            <ul className="space-y-2 text-xs text-[#2C2C2A]/80">
              <li>
                <a href="#education" className="hover:text-[#5A7869] transition-colors">
                  사진 입문 클래스
                </a>
              </li>
              <li>
                <a href="#education" className="hover:text-[#8C6877] transition-colors">
                  파인아트 창작 심화
                </a>
              </li>
              <li>
                <a href="#education" className="hover:text-[#5C738E] transition-colors">
                  디지털 암실 & 컬러
                </a>
              </li>
              <li>
                <a href="#education" className="hover:text-[#5A7869] transition-colors">
                  작가 데뷔 멘토십
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8A8882] block">
              Gallery & Advisory
            </span>
            <ul className="space-y-2 text-xs text-[#2C2C2A]/80">
              <li>
                <a href="#exhibitions" className="hover:text-[#8C6877] transition-colors">
                  현재 기획전
                </a>
              </li>
              <li>
                <a href="#exhibitions" className="hover:text-[#8C6877] transition-colors">
                  수강생 특별전
                </a>
              </li>
              <li>
                <a href="#consulting" className="hover:text-[#5C738E] transition-colors">
                  1:1 포트폴리오 크리틱
                </a>
              </li>
              <li>
                <a href="#consulting" className="hover:text-[#5C738E] transition-colors">
                  도록 출판 기획
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8A8882] block">
              Newsletter & Archive
            </span>
            <p className="text-xs text-[#2C2C2A]/70 leading-relaxed">
              서일아카데미의 신규 전시 일정 및 계절별 사진 레시피 레터를 격주로 전해드립니다.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#E2ECE9] border border-[#CBDCD6] text-xs text-[#476556] flex items-center gap-2 font-mono">
                <CheckCircle2 className="w-4 h-4 text-[#5A7869]" />
                <span>뉴스레터 구독이 완료되었습니다.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex items-stretch gap-0">
                <input
                  type="email"
                  required
                  placeholder="이메일 주소 입력"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E5E0D8] text-xs text-[#2C2C2A] focus:outline-none focus:border-[#2C2C2A]"
                />
                <button
                  type="submit"
                  className="px-4 bg-[#2C2C2A] hover:bg-[#454542] text-white transition-colors shrink-0 flex items-center justify-center"
                  aria-label="Subscribe"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Business Credentials */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#8A8882] gap-4">
          <div>
            <p>© 2026 SEOIL ACADEMY & SPACE. All Rights Reserved.</p>
            <p className="mt-0.5">
              상호명: 서일아카데미 · 대표자: 윤서일 · 사업자등록번호: 101-82-49201 · 서울특별시 종로구 삼청로 84-2
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#2C2C2A] transition-colors flex items-center gap-1"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>@seoil.academy</span>
            </a>
            <span>·</span>
            <a href="#main-navbar" className="hover:text-[#2C2C2A] transition-colors">
              맨 위로 이동
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
