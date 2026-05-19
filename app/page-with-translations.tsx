"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import {
  Search,
  MapPin,
  Bed,
  Bath,
  Square,
  Phone,
  Mail,
  ChevronDown,
  Star,
  Home,
  Building2,
  Castle,
  TreePine,
  Shield,
  Award,
  Users,
  Clock,
  ArrowRight,
  Menu,
  X,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Quote,
  CheckCircle2,
  Sparkles,
  Heart,
  Eye,
  Share2,
  Calendar,
  Car,
  Waves,
  Mountain,
  Dumbbell,
  Wind,
  Flame,
  ChevronLeft,
  ChevronRight,
  Filter,
  Grid3X3,
  List,
  Sparkle,
  Compass,
  Trees,
  Globe,
} from "lucide-react";
import { translations, Language } from "@/lib/translations";

// Intersection Observer Hook for scroll animations
function useInView(options = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [options]);

  return { ref, isInView };
}

// Navbar Component with Language Switcher
function Navbar({ 
  onOpenListings, 
  language, 
  onLanguageChange 
}: { 
  onOpenListings: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const t = translations[language];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: t.navbar.home },
    { href: "#properties", label: t.navbar.properties },
    { href: "#about", label: t.navbar.about },
    { href: "#services", label: t.navbar.services },
    { href: "#testimonials", label: t.navbar.testimonials },
    { href: "#contact", label: t.navbar.contact },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "glass shadow-lg py-5"
          : "bg-transparent py-7"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-12 h-12 gold-gradient rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
              <Castle className="w-7 h-7 text-foreground" />
            </div>
            <span className={`text-2xl font-bold tracking-tight ${isScrolled ? "text-foreground" : "text-white"}`}>
              Prestige<span className="gold-gradient-text">Estates</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-base font-medium tracking-wide transition-all hover:text-[#D4AF37] relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#D4AF37] hover:after:w-full after:transition-all ${
                  isScrolled ? "text-foreground" : "text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={onOpenListings}
              className={`text-base font-medium tracking-wide transition-all hover:text-[#D4AF37] relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#D4AF37] hover:after:w-full after:transition-all flex items-center gap-1.5 ${
                isScrolled ? "text-foreground" : "text-white"
              }`}
            >
              <Sparkles className="w-5 h-5" />
              {t.navbar.exclusiveListings}
            </button>
          </div>

          {/* CTA and Language Selector */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Selector */}
            <div className="relative group">
              <button
                onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                  isScrolled 
                    ? "text-foreground hover:bg-gray-200/10" 
                    : "text-white hover:bg-white/10"
                } font-medium`}
              >
                <Globe className="w-5 h-5" />
                {language.toUpperCase()}
              </button>
              
              {isLanguageMenuOpen && (
                <div className="absolute right-0 mt-2 glass rounded-lg shadow-lg overflow-hidden z-50">
                  <button
                    onClick={() => {
                      onLanguageChange('en');
                      setIsLanguageMenuOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2 hover:bg-[#D4AF37]/20 transition ${
                      language === 'en' ? 'bg-[#D4AF37]/30 font-bold' : ''
                    }`}
                  >
                    🇬🇧 English
                  </button>
                  <button
                    onClick={() => {
                      onLanguageChange('fr');
                      setIsLanguageMenuOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2 hover:bg-[#D4AF37]/20 transition ${
                      language === 'fr' ? 'bg-[#D4AF37]/30 font-bold' : ''
                    }`}
                  >
                    🇫🇷 Français
                  </button>
                </div>
              )}
            </div>

            <a
              href="#contact"
              className="gold-gradient text-foreground px-7 py-3 rounded-full text-base font-semibold hover:opacity-90 hover:scale-105 transition-all shadow-md"
            >
              {t.navbar.getStarted}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 hover:scale-110 transition-transform ${isScrolled ? "text-foreground" : "text-white"}`}
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 animate-fade-in">
            <div className="glass rounded-2xl p-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-foreground font-medium py-2 hover:text-[#D4AF37] hover:translate-x-2 transition-all"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => { onOpenListings(); setIsMobileMenuOpen(false); }}
                className="flex items-center gap-2 w-full text-left text-foreground font-medium py-2 hover:text-[#D4AF37] hover:translate-x-2 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                {t.navbar.exclusiveListings}
              </button>

              {/* Mobile Language Selector */}
              <div className="border-t border-white/20 pt-4 mt-4">
                <div className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Language
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      onLanguageChange('en');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex-1 px-3 py-2 rounded-lg transition ${
                      language === 'en'
                        ? 'gold-gradient text-foreground font-bold'
                        : 'bg-white/10 text-foreground hover:bg-white/20'
                    }`}
                  >
                    🇬🇧 EN
                  </button>
                  <button
                    onClick={() => {
                      onLanguageChange('fr');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex-1 px-3 py-2 rounded-lg transition ${
                      language === 'fr'
                        ? 'gold-gradient text-foreground font-bold'
                        : 'bg-white/10 text-foreground hover:bg-white/20'
                    }`}
                  >
                    🇫🇷 FR
                  </button>
                </div>
              </div>

              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block gold-gradient text-foreground text-center px-6 py-3 rounded-full font-semibold mt-4 hover:scale-105 transition-transform"
              >
                {t.navbar.getStarted}
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// Export the Navbar component for use in the main page
// All other sections will follow similar pattern with language prop

export { Navbar };
