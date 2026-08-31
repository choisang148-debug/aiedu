import React from 'react';
import { MapPin, Clock, Phone, Mail, Navigation, Car, Train, Camera } from 'lucide-react';
import { SPACE_FACILITIES } from '../data/academyData';

export const SpaceInfoSection: React.FC = () => {
  return (
    <section id="space" className="py-20 border-t border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#185E43] font-medium mb-3">
            05. Architecture & Studio Facilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-[#2C2C2A] tracking-tight font-serif-title">
            서일 스페이스 삼청
          </h2>
          <p className="text-xs sm:text-sm text-[#2C2C2A]/75 mt-2 font-normal leading-relaxed">
            북촌과 삼청동의 고즈넉한 돌담길 사이에 자리한 서일아카데미의 복합 예술 공간입니다.
            전통 한옥의 자연광과 현대 미술관급 갤러리, 최신 디지털 캘리브레이션 랩이 조화를 이룹니다.
          </p>
        </div>

        {/* 3 Space Facility Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {SPACE_FACILITIES.map((facility) => (
            <div
              key={facility.id}
              className="bg-white p-5 border border-[#E5E0D8] shadow-[0_2px_15px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:border-[#2C2C2A] transition-all"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#F6F4EF] mb-4 border border-[#E5E0D8]">
                  <img
                    src={facility.image}
                    alt={facility.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <h3 className="text-lg font-light text-[#2C2C2A] font-serif-title">
                  {facility.name}
                </h3>
                <p className="text-[10px] uppercase tracking-widest text-[#8A8882] font-mono mt-0.5">
                  {facility.nameEn}
                </p>
                <p className="text-xs text-[#2C2C2A]/75 mt-2 leading-relaxed font-light">
                  {facility.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E5E0D8] flex flex-wrap gap-1.5">
                {facility.details.map((d, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono font-semibold uppercase tracking-wider bg-[#D1EAE0] text-[#0D4530] px-2 py-0.5 border border-[#8CCDB3]"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Location & Visiting Guide Grid */}
        <div className="bg-[#FAF7F2] p-6 sm:p-10 border border-[#E5E0D8] grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Transport & Operation details */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl sm:text-2xl font-light text-[#2C2C2A] font-serif-title">
              방문 및 오시는 길
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#2C2C2A]">
              <div className="bg-white p-4 border border-[#E5E0D8]">
                <div className="flex items-center gap-2 text-[#185E43] font-semibold mb-1.5">
                  <MapPin className="w-4 h-4" />
                  <span className="font-mono text-[11px] uppercase tracking-wider">주소 및 위치</span>
                </div>
                <p className="text-[#2C2C2A]/85 leading-relaxed font-light">
                  서울시 종로구 삼청로 84-2 (서일아카데미 빌딩 1~3F)
                </p>
                <span className="text-[10px] text-[#8A8882] block mt-1 font-light">
                  * 삼청동 주민센터 도보 2분, 국립현대미술관 서울관 도보 5분
                </span>
              </div>

              <div className="bg-white p-4 border border-[#E5E0D8]">
                <div className="flex items-center gap-2 text-[#185E43] font-semibold mb-1.5">
                  <Clock className="w-4 h-4" />
                  <span className="font-mono text-[11px] uppercase tracking-wider">운영 시간</span>
                </div>
                <p className="text-[#2C2C2A]/85 leading-relaxed font-light">
                  화요일 ~ 일요일 11:00 — 19:00
                </p>
                <span className="text-[10px] text-[#8A8882] block mt-1 font-light">
                  * 매주 월요일 정기 휴관 (주말 야간 강의는 21:00까지 진행)
                </span>
              </div>

              <div className="bg-white p-4 border border-[#E5E0D8]">
                <div className="flex items-center gap-2 text-[#185E43] font-semibold mb-1.5">
                  <Train className="w-4 h-4" />
                  <span className="font-mono text-[11px] uppercase tracking-wider">대중교통</span>
                </div>
                <p className="text-[#2C2C2A]/85 leading-relaxed font-light">
                  지하철 3호선 안국역 1번 출구 (도보 12분) 또는 종로11번 마을버스 '삼청동 주민센터' 하차
                </p>
              </div>

              <div className="bg-white p-4 border border-[#E5E0D8]">
                <div className="flex items-center gap-2 text-[#185E43] font-semibold mb-1.5">
                  <Car className="w-4 h-4" />
                  <span className="font-mono text-[11px] uppercase tracking-wider">주차 안내</span>
                </div>
                <p className="text-[#2C2C2A]/85 leading-relaxed font-light">
                  건물 내 발렛 주차 (최대 4대 가능) 또는 인근 삼청동 공영주차장 이용 권장
                </p>
              </div>
            </div>
          </div>

          {/* Right: Map Card & Direct Contact */}
          <div className="lg:col-span-5 bg-white p-6 border border-[#E5E0D8] flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-[#8A8882] font-semibold block mb-2">
                SAMCHEONG ART DISTRICT
              </span>
              <h4 className="text-base font-light text-[#2C2C2A] font-serif-title">
                서일아카데미 고객센터 & 투어 예약
              </h4>
              <p className="text-xs text-[#2C2C2A]/70 mt-1 leading-relaxed font-light">
                시설 투어 및 방문 상담은 원활한 안내를 위해 100% 사전 예약제로 운영됩니다.
              </p>

              <div className="mt-5 space-y-2 text-xs text-[#2C2C2A]/85">
                <div className="flex items-center gap-2.5 p-2.5 bg-[#FAF7F2] border border-[#E5E0D8]">
                  <Phone className="w-3.5 h-3.5 text-[#185E43]" />
                  <span className="font-mono text-[11px]">02-739-1840 (화~일 10:00 - 18:00)</span>
                </div>
                <div className="flex items-center gap-2.5 p-2.5 bg-[#FAF7F2] border border-[#E5E0D8]">
                  <Mail className="w-3.5 h-3.5 text-[#185E43]" />
                  <span className="font-mono text-[11px]">contact@seoil-academy.kr</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E0D8]">
              <a
                href="https://map.naver.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 bg-[#D1EAE0] hover:bg-[#BFE0D2] text-[#0D4530] text-[11px] uppercase font-mono tracking-widest font-semibold transition-colors flex items-center justify-center gap-2 border border-[#8CCDB3]"
              >
                <Navigation className="w-3.5 h-3.5 text-[#185E43]" />
                <span>Naver Map Navigation →</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
