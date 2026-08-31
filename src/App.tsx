/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { QuickJumpCards } from './components/QuickJumpCards';
import { EducationSection } from './components/EducationSection';
import { CurriculumModal } from './components/CurriculumModal';
import { ExhibitionSection } from './components/ExhibitionSection';
import { ExhibitionLightboxModal } from './components/ExhibitionLightboxModal';
import { ConsultingSection } from './components/ConsultingSection';
import { ConsultingInquiryModal } from './components/ConsultingInquiryModal';
import { FilmPresetViewer } from './components/FilmPresetViewer';
import { SpaceInfoSection } from './components/SpaceInfoSection';
import { RegistrationModal } from './components/RegistrationModal';
import { Footer } from './components/Footer';
import { EducationClass, ExhibitionItem } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Modals state
  const [selectedCurriculumClass, setSelectedCurriculumClass] =
    useState<EducationClass | null>(null);
  const [isCurriculumOpen, setIsCurriculumOpen] = useState<boolean>(false);

  const [selectedExhibition, setSelectedExhibition] =
    useState<ExhibitionItem | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  const [isRegistrationOpen, setIsRegistrationOpen] = useState<boolean>(false);
  const [regClassId, setRegClassId] = useState<string | undefined>(undefined);

  const [isConsultingOpen, setIsConsultingOpen] = useState<boolean>(false);
  const [consultingData, setConsultingData] = useState<
    | {
        packageId?: string;
        sessions?: number;
        selectedOptions?: string[];
        mentorId?: string;
        calculatedPrice?: number;
      }
    | undefined
  >(undefined);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['education', 'exhibitions', 'consulting', 'recipes', 'space'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            return;
          }
        }
      }
      if (window.scrollY < 400) {
        setActiveSection('hero');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenCurriculum = (c: EducationClass) => {
    setSelectedCurriculumClass(c);
    setIsCurriculumOpen(true);
  };

  const handleApplyForClass = (classId?: string) => {
    setRegClassId(classId);
    setIsRegistrationOpen(true);
  };

  const handleOpenLightbox = (item: ExhibitionItem) => {
    setSelectedExhibition(item);
    setIsLightboxOpen(true);
  };

  const handleBookVisit = (title: string) => {
    // Open consulting/visit inquiry modal prefilled with space visit
    setConsultingData({
      packageId: 'consult-01',
      sessions: 1,
      selectedOptions: ['opt-gallery'],
      mentorId: 'curator',
      calculatedPrice: 0,
    });
    setIsConsultingOpen(true);
  };

  const handleOpenConsultingInquiry = (initialData?: {
    packageId?: string;
    sessions?: number;
    selectedOptions?: string[];
    mentorId?: string;
    calculatedPrice?: number;
  }) => {
    setConsultingData(initialData);
    setIsConsultingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#2C2C2A] flex flex-col font-sans selection:bg-[#E2ECE9] selection:text-[#2C2C2A]">
      {/* Navigation Header */}
      <Navbar
        onOpenRegister={handleApplyForClass}
        onOpenConsulting={() => handleOpenConsultingInquiry()}
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section with Pastel Slider */}
        <HeroSection
          onNavigate={handleNavigate}
          onOpenConsulting={() => handleOpenConsultingInquiry()}
        />

        {/* 2. Three Pastel Quick Jump Action Cards */}
        <QuickJumpCards onNavigate={handleNavigate} />

        {/* 3. Education Section (5 Classes & Level Filter) */}
        <EducationSection
          onSelectClassForCurriculum={handleOpenCurriculum}
          onApplyForClass={handleApplyForClass}
        />

        {/* 4. Exhibitions Section (Modular Grid & Lightbox) */}
        <ExhibitionSection
          onOpenLightbox={handleOpenLightbox}
          onBookVisit={handleBookVisit}
        />

        {/* 5. Advisory Consulting & Live Cost Estimator */}
        <ConsultingSection
          onOpenConsultingInquiry={handleOpenConsultingInquiry}
        />

        {/* 6. Curated Pastel Tone Recipes */}
        <FilmPresetViewer />

        {/* 7. Samcheong Space & Visitor Info */}
        <SpaceInfoSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      {/* 1. Curriculum Modal */}
      <CurriculumModal
        educationClass={selectedCurriculumClass}
        isOpen={isCurriculumOpen}
        onClose={() => {
          setIsCurriculumOpen(false);
          setSelectedCurriculumClass(null);
        }}
        onApply={(classId) => {
          setIsCurriculumOpen(false);
          handleApplyForClass(classId);
        }}
      />

      {/* 2. Exhibition Lightbox Modal */}
      <ExhibitionLightboxModal
        exhibition={selectedExhibition}
        isOpen={isLightboxOpen}
        onClose={() => {
          setIsLightboxOpen(false);
          setSelectedExhibition(null);
        }}
        onBookVisit={handleBookVisit}
      />

      {/* 3. Class Registration Modal */}
      <RegistrationModal
        initialClassId={regClassId}
        isOpen={isRegistrationOpen}
        onClose={() => {
          setIsRegistrationOpen(false);
          setRegClassId(undefined);
        }}
      />

      {/* 4. 1:1 Consulting Inquiry Modal */}
      <ConsultingInquiryModal
        initialData={consultingData}
        isOpen={isConsultingOpen}
        onClose={() => {
          setIsConsultingOpen(false);
          setConsultingData(undefined);
        }}
      />
    </div>
  );
}
