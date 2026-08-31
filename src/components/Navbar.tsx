import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sparkles, Calendar, BookOpen, Compass } from 'lucide-react';

interface NavbarProps {
  onOpenRegister: (classId?: string) => void;
  onOpenConsulting: (packageId?: string) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenRegister,
  onOpenConsulting,
  activeSection
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: '교육 과정', labelEn: 'Education', href: '#education', id: 'education' },
    { label: '기획 전시', labelEn: 'Exhibitions', href: '#exhibitions', id: 'exhibitions' },
    { label: '사진 컨설팅', labelEn: 'Consulting', href: '#consulting', id: 'consulting' },
    { label: '컬러 레시피', labelEn: 'Tone Recipe', href: '#recipes', id: 'recipes' },
    { label: '서일 스페이스', labelEn: 'Space & Map', href: '#space', id: 'space' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#E5E0D8] py-4 shadow-[0_4px_20px_rgba(0,0,0,0.02)]'
          : 'bg-[#FBF9F5] border-b border-[#E5E0D8] py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          id="brand-logo-link"
          className="group flex flex-col items-start focus:outline-none"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 bg-[#185E43] transition-transform duration-300 group-hover:scale-125"></span>
            <span className="font-display tracking-[0.3em] text-xl sm:text-2xl font-light text-[#2C2C2A] uppercase">
              SEOIL ACADEMY
            </span>
          </div>
          <span className="text-[10px] tracking-[0.15em] text-[#2C2C2A]/60 font-light pl-4 uppercase">
            Photography & Visual Arts · Samcheong
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center space-x-10 text-[11px] uppercase tracking-widest font-medium">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                id={`nav-link-${link.id}`}
                href={link.href}
                className={`transition-colors relative py-1 ${
                  isActive
                    ? 'text-[#185E43] font-semibold'
                    : 'text-[#2C2C2A]/80 hover:text-[#185E43]'
                }`}
              >
                <span>{link.labelEn}</span>
                <span className="ml-1 text-[10px] tracking-normal font-light opacity-60">({link.label})</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#185E43]"></span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            id="nav-consult-cta-btn"
            onClick={() => onOpenConsulting()}
            className="px-5 py-2.5 bg-[#D8E6F7] text-[#0A3158] text-[11px] uppercase tracking-widest font-medium border border-[#9CC2ED] hover:bg-[#BFD6F2] transition-all"
          >
            Consulting
          </button>
          <button
            id="nav-register-cta-btn"
            onClick={() => onOpenRegister()}
            className="px-5 py-2.5 border border-[#2C2C2A] text-[#2C2C2A] text-[11px] uppercase tracking-widest font-medium hover:bg-[#2C2C2A] hover:text-white transition-all flex items-center gap-1.5"
          >
            <span>Class Enrollment</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          id="mobile-menu-toggle-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#2C2C2A] border border-[#E5E0D8] bg-white hover:bg-[#D1EAE0]/50 transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className="lg:hidden bg-[#FBF9F5] border-b border-[#E5E0D8] px-6 py-6 shadow-xl animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.id}
                id={`mobile-nav-${link.id}`}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 border-b border-[#E5E0D8] text-[#2C2C2A] hover:text-[#185E43]"
              >
                <div>
                  <span className="block text-[11px] uppercase tracking-widest font-medium text-[#2C2C2A]">
                    {link.labelEn}
                  </span>
                  <span className="text-xs font-normal text-[#8A8882]">{link.label}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#8A8882]" />
              </a>
            ))}

            <div className="pt-4 grid grid-cols-2 gap-3">
              <button
                id="mobile-consult-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsulting();
                }}
                className="w-full py-3 text-[11px] uppercase tracking-widest font-medium text-[#0A3158] bg-[#D8E6F7] border border-[#9CC2ED] text-center"
              >
                Consulting
              </button>
              <button
                id="mobile-register-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRegister();
                }}
                className="w-full py-3 text-[11px] uppercase tracking-widest font-medium text-white bg-[#2C2C2A] text-center"
              >
                Enrollment
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
