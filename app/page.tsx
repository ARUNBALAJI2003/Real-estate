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

// Navbar Component - Exclusive Listings opens dedicated listings page, phone number removed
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
          ? "glass shadow-lg py-4"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group flex-shrink-0">
            <div className="w-10 h-10 gold-gradient rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
              <Castle className="w-6 h-6 text-foreground" />
            </div>
            <span className={`text-xl font-bold tracking-tight ${isScrolled ? "text-foreground" : "text-white"}`}>
              Prestige<span className="gold-gradient-text">Estates</span>
            </span>
          </a>

          {/* Desktop Navigation - centered */}
          <div className="hidden xl:flex items-center justify-center gap-6 flex-wrap">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-all hover:text-[#D4AF37] relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#D4AF37] hover:after:w-full after:transition-all whitespace-nowrap ${
                  isScrolled ? "text-foreground" : "text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={onOpenListings}
              className={`text-sm font-medium tracking-wide transition-all hover:text-[#D4AF37] relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#D4AF37] hover:after:w-full after:transition-all flex items-center gap-1.5 whitespace-nowrap ${
                isScrolled ? "text-foreground" : "text-white"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              {t.navbar.exclusiveListings}
            </button>
          </div>

          {/* lg nav (condensed, no Exclusive Listings) */}
          <div className="hidden lg:flex xl:hidden items-center justify-center gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-all hover:text-[#D4AF37] whitespace-nowrap ${
                  isScrolled ? "text-foreground" : "text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA and Language Selector */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-full transition-all ${
                  isScrolled 
                    ? "text-foreground hover:bg-gray-200/10" 
                    : "text-white hover:bg-white/10"
                } font-medium`}
                title={t.navbar.selectLanguage}
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm font-bold">{language.toUpperCase()}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              
              {isLanguageMenuOpen && (
                <div className="absolute right-0 mt-2 glass rounded-lg shadow-lg overflow-hidden z-50 min-w-max">
                  <button
                    onClick={() => {
                      onLanguageChange('en');
                      setIsLanguageMenuOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-3 hover:bg-[#D4AF37]/20 transition ${
                      language === 'en' ? 'bg-[#D4AF37]/30 font-bold' : 'text-foreground'
                    }`}
                  >
                    🇬🇧 English
                  </button>
                  <button
                    onClick={() => {
                      onLanguageChange('fr');
                      setIsLanguageMenuOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-3 hover:bg-[#D4AF37]/20 transition ${
                      language === 'fr' ? 'bg-[#D4AF37]/30 font-bold' : 'text-foreground'
                    }`}
                  >
                    🇫🇷 Français
                  </button>
                </div>
              )}
            </div>

            <a
              href="#contact"
              className="gold-gradient text-foreground px-5 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 hover:scale-105 transition-all shadow-md whitespace-nowrap"
            >
              {t.navbar.getStarted}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 hover:scale-110 transition-transform justify-self-end ${isScrolled ? "text-foreground" : "text-white"}`}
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
                <div className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  {t.navbar.language}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      onLanguageChange('en');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex-1 px-3 py-2 rounded-lg transition font-semibold ${
                      language === 'en'
                        ? 'gold-gradient text-foreground'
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
                    className={`flex-1 px-3 py-2 rounded-lg transition font-semibold ${
                      language === 'fr'
                        ? 'gold-gradient text-foreground'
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

// Hero Section with Functional Search
function Hero({ onSearch, onOpenListings, language }: { onSearch: (filters: SearchFilters) => void; onOpenListings: () => void; language: Language }) {
  const t = translations[language];
  const [searchLocation, setSearchLocation] = useState("");
  const [searchType, setSearchType] = useState("All Types");
  const [searchPrice, setSearchPrice] = useState("Any Price");

  const handleSearch = () => {
    onSearch({
      location: searchLocation,
      type: searchType,
      price: searchPrice
    });
    // Scroll to properties section
    const propertiesSection = document.getElementById('properties');
    if (propertiesSection) {
      propertiesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-mansion.jpg"
          alt="Luxury mansion with ocean view"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center">
          <p className="text-[#D4AF37] text-sm font-semibold tracking-[0.3em] uppercase mb-4 animate-fade-in">
            {t.hero.eyebrow}
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up">
            <span className="block">{t.hero.titleA}</span>
            <span className="block mt-2">
              <span className="gold-gradient-text">{t.hero.titleGold}</span> {t.hero.titleB}
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 animate-fade-in-up delay-200">
            {t.hero.subtitle}
          </p>

          {/* Functional Search Bar */}
          <div className="glass rounded-2xl p-4 sm:p-6 max-w-4xl mx-auto animate-fade-in-up delay-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 block text-left">
                  {t.hero.location}
                </label>
                <div className="flex items-center gap-2 bg-secondary rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-[#D4AF37] transition-all">
                  <MapPin className="w-5 h-5 text-[#D4AF37]" />
                  <input
                    type="text"
                    placeholder={t.hero.locationPlaceholder}
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="bg-transparent w-full outline-none text-foreground placeholder:text-muted-foreground"
                  />
                </div>
              </div>
              <div className="relative">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 block text-left">
                  {t.hero.propertyType}
                </label>
                <div className="flex items-center gap-2 bg-secondary rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-[#D4AF37] transition-all">
                  <Home className="w-5 h-5 text-[#D4AF37]" />
                  <select 
                    value={searchType}
                    onChange={(e) => setSearchType(e.target.value)}
                    className="bg-transparent w-full outline-none text-foreground appearance-none cursor-pointer"
                  >
                    <option>{t.hero.allTypes}</option>
                    <option>{t.hero.villa}</option>
                    <option>{t.hero.house}</option>
                    <option>{t.hero.apartment}</option>
                    <option>{t.hero.penthouse}</option>
                    <option>{t.hero.mansion}</option>
                    <option>{t.hero.estate}</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
              <div className="relative">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2 block text-left">
                  {t.hero.priceRange}
                </label>
                <div className="flex items-center gap-2 bg-secondary rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-[#D4AF37] transition-all">
                  <span className="text-[#D4AF37] font-semibold">$</span>
                  <select 
                    value={searchPrice}
                    onChange={(e) => setSearchPrice(e.target.value)}
                    className="bg-transparent w-full outline-none text-foreground appearance-none cursor-pointer"
                  >
                    <option>{t.hero.anyPrice}</option>
                    <option>$1M - $10M</option>
                    <option>$10M - $20M</option>
                    <option>$20M+</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
              <button 
                onClick={handleSearch}
                className="gold-gradient rounded-lg px-6 py-3 flex items-center justify-center gap-2 font-semibold text-foreground hover:opacity-90 hover:scale-105 transition-all sm:mt-6"
              >
                <Search className="w-5 h-5" />
                <span>{t.hero.search}</span>
              </button>
            </div>
          </div>

          {/* CTA Buttons - Exclusive Listings opens the dedicated listings page */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 animate-fade-in-up delay-400">
            <button
              onClick={onOpenListings}
              className="group gold-gradient text-foreground px-8 py-4 rounded-full font-semibold hover:opacity-90 hover:scale-105 transition-all inline-flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              {t.hero.exclusiveListings}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
            <a
              href="#properties"
              className="group border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-foreground transition-all inline-flex items-center justify-center gap-2"
            >
              {t.hero.browseProperties}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 sm:gap-16 mt-12 animate-fade-in-up delay-500">
            {[
              { value: "500+", label: t.hero.stat1 },
              { value: "$2B+", label: t.hero.stat2 },
              { value: "15+", label: t.hero.stat3 },
              { value: "98%", label: t.hero.stat4 },
            ].map((stat) => (
              <div key={stat.label} className="text-center group cursor-default">
                <p className="text-3xl sm:text-4xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">{stat.value}</p>
                <p className="text-sm text-white/70 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <a href="#properties" className="flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors group">
          <span className="text-xs tracking-wider uppercase">{t.hero.scroll}</span>
          <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
        </a>
      </div>
    </section>
  );
}

// Search Filters Type
interface SearchFilters {
  location: string;
  type: string;
  price: string;
}

// Extended Property Data with more details
const properties = [
  {
    id: 1,
    title: "Modern Oceanfront Villa",
    location: "Malibu, California",
    address: "21540 Pacific Coast Highway, Malibu, CA 90265",
    price: "$12,500,000",
    priceValue: 12500000,
    beds: 6,
    baths: 8,
    area: "8,500 sqft",
    areaValue: 8500,
    image: "/images/property-1.jpg",
    images: ["/images/property-1.jpg", "/images/gallery-1.jpg", "/images/gallery-2.jpg", "/images/gallery-3.jpg"],
    badge: "Featured",
    type: "Villa",
    yearBuilt: 2021,
    parking: 4,
    description: "This breathtaking modern oceanfront villa offers panoramic views of the Pacific Ocean. Featuring floor-to-ceiling windows, an infinity pool that seemingly merges with the ocean, and state-of-the-art smart home technology throughout. The open-concept living space flows seamlessly to expansive outdoor entertaining areas.",
    amenities: ["Infinity Pool", "Ocean View", "Smart Home", "Home Theater", "Wine Cellar", "Gym", "Spa", "Private Beach Access"],
    featured: true,
  },
  {
    id: 2,
    title: "Skyline Penthouse Suite",
    location: "Manhattan, New York",
    address: "432 Park Avenue, Penthouse B, New York, NY 10022",
    price: "$18,900,000",
    priceValue: 18900000,
    beds: 4,
    baths: 5,
    area: "6,200 sqft",
    areaValue: 6200,
    image: "/images/property-2.jpg",
    images: ["/images/property-2.jpg", "/images/gallery-1.jpg", "/images/gallery-4.jpg", "/images/gallery-2.jpg"],
    badge: "Premium",
    type: "Penthouse",
    yearBuilt: 2020,
    parking: 2,
    description: "Experience the pinnacle of Manhattan luxury living in this stunning penthouse suite. With 360-degree views of the city skyline, Central Park, and beyond, this residence features 12-foot ceilings, custom Italian finishes, and a private elevator entrance.",
    amenities: ["City Views", "Private Elevator", "Concierge", "Rooftop Terrace", "Wine Storage", "Chef Kitchen", "Library", "Smart Home"],
    featured: true,
  },
  {
    id: 3,
    title: "Tuscan Estate Retreat",
    location: "Beverly Hills, CA",
    address: "1001 Summit Drive, Beverly Hills, CA 90210",
    price: "$24,750,000",
    priceValue: 24750000,
    beds: 8,
    baths: 10,
    area: "12,000 sqft",
    areaValue: 12000,
    image: "/images/property-3.jpg",
    images: ["/images/property-3.jpg", "/images/gallery-3.jpg", "/images/gallery-1.jpg", "/images/gallery-4.jpg"],
    badge: "Exclusive",
    type: "Mansion",
    yearBuilt: 2019,
    parking: 6,
    description: "This magnificent Tuscan-inspired estate sits on over 2 acres of manicured grounds in prestigious Beverly Hills. The property features hand-carved stone details, imported Italian materials, a grand courtyard with fountain, and breathtaking city views.",
    amenities: ["Guest House", "Tennis Court", "Pool House", "Wine Cellar", "Home Theater", "Gym", "Staff Quarters", "Security System"],
    featured: true,
  },
  {
    id: 4,
    title: "Beachfront Paradise",
    location: "Miami Beach, Florida",
    address: "7777 Collins Avenue, Miami Beach, FL 33141",
    price: "$8,950,000",
    priceValue: 8950000,
    beds: 5,
    baths: 6,
    area: "5,800 sqft",
    areaValue: 5800,
    image: "/images/property-4.jpg",
    images: ["/images/property-4.jpg", "/images/gallery-2.jpg", "/images/gallery-1.jpg", "/images/gallery-4.jpg"],
    badge: "New",
    type: "Villa",
    yearBuilt: 2023,
    parking: 3,
    description: "Step into paradise with this stunning beachfront villa on Miami Beach. Contemporary design meets tropical elegance with seamless indoor-outdoor living, a resort-style pool, and direct beach access. Perfect for those seeking the ultimate Miami lifestyle.",
    amenities: ["Beach Access", "Infinity Pool", "Outdoor Kitchen", "Boat Dock", "Home Automation", "Hurricane Windows", "Spa", "Cabana"],
    featured: false,
  },
  {
    id: 5,
    title: "Classic Georgian Manor",
    location: "Greenwich, Connecticut",
    address: "100 Round Hill Road, Greenwich, CT 06831",
    price: "$15,200,000",
    priceValue: 15200000,
    beds: 7,
    baths: 9,
    area: "10,500 sqft",
    areaValue: 10500,
    image: "/images/property-5.jpg",
    images: ["/images/property-5.jpg", "/images/gallery-3.jpg", "/images/gallery-2.jpg", "/images/gallery-1.jpg"],
    badge: "Featured",
    type: "Estate",
    yearBuilt: 2018,
    parking: 5,
    description: "This stately Georgian manor represents timeless elegance on 5 acres of pristine grounds. Features include a grand foyer with sweeping staircase, formal living and dining rooms, a chef&apos;s kitchen, and beautifully appointed guest suites throughout.",
    amenities: ["Pool", "Tennis Court", "Garden House", "Library", "Home Office", "Wine Cellar", "Carriage House", "Formal Gardens"],
    featured: false,
  },
  {
    id: 6,
    title: "Alpine Luxury Chalet",
    location: "Aspen, Colorado",
    address: "555 Aspen Mountain Road, Aspen, CO 81611",
    price: "$21,000,000",
    priceValue: 21000000,
    beds: 6,
    baths: 7,
    area: "7,800 sqft",
    areaValue: 7800,
    image: "/images/property-6.jpg",
    images: ["/images/property-6.jpg", "/images/gallery-4.jpg", "/images/gallery-1.jpg", "/images/gallery-3.jpg"],
    badge: "Premium",
    type: "Estate",
    yearBuilt: 2022,
    parking: 4,
    description: "Experience the ultimate ski-in/ski-out luxury in this magnificent alpine chalet. Featuring dramatic mountain views, soaring timber ceilings, a stone fireplace, and world-class amenities. Perfect for entertaining with multiple living areas and a gourmet kitchen.",
    amenities: ["Ski Access", "Hot Tub", "Fireplace", "Mountain Views", "Heated Floors", "Wine Room", "Media Room", "Mudroom"],
    featured: true,
  },
  {
    id: 7,
    title: "Sunset Hills Family House",
    location: "Austin, Texas",
    address: "2105 Sunset Hills Drive, Austin, TX 78746",
    price: "$3,450,000",
    priceValue: 3450000,
    beds: 5,
    baths: 4,
    area: "4,200 sqft",
    areaValue: 4200,
    image: "/images/property-4.jpg",
    images: ["/images/property-4.jpg", "/images/gallery-1.jpg", "/images/gallery-3.jpg", "/images/gallery-2.jpg"],
    badge: "New",
    type: "House",
    yearBuilt: 2023,
    parking: 3,
    description: "A warm, family-focused contemporary house tucked into the rolling hills of west Austin. Bright open-plan living, a chef's kitchen with custom cabinetry, and a sun-drenched backyard with pool and fire pit make this the ideal modern family retreat.",
    amenities: ["Pool", "Outdoor Kitchen", "Smart Home", "Home Office", "Playroom", "Three-Car Garage", "Fire Pit", "Mature Trees"],
    featured: false,
  },
  {
    id: 8,
    title: "Lakefront Garden Villa",
    location: "Lake Tahoe, Nevada",
    address: "880 Lakeshore Boulevard, Incline Village, NV 89451",
    price: "$6,750,000",
    priceValue: 6750000,
    beds: 5,
    baths: 5,
    area: "5,100 sqft",
    areaValue: 5100,
    image: "/images/property-1.jpg",
    images: ["/images/property-1.jpg", "/images/gallery-2.jpg", "/images/gallery-4.jpg", "/images/gallery-3.jpg"],
    badge: "Featured",
    type: "Villa",
    yearBuilt: 2020,
    parking: 3,
    description: "Wake up to crystal-clear lake views from this stunning lakefront villa. Wraparound decks, floor-to-ceiling windows, and a private dock make this property a year-round getaway. The thoughtfully designed interior balances rustic warmth with modern luxury.",
    amenities: ["Private Dock", "Lake Views", "Hot Tub", "Wine Cellar", "Chef Kitchen", "Game Room", "Fireplace", "Boat Storage"],
    featured: true,
  },
  {
    id: 9,
    title: "Downtown Loft Apartment",
    location: "Chicago, Illinois",
    address: "401 N Wabash Avenue, Unit 4203, Chicago, IL 60611",
    price: "$2,150,000",
    priceValue: 2150000,
    beds: 2,
    baths: 3,
    area: "2,400 sqft",
    areaValue: 2400,
    image: "/images/property-2.jpg",
    images: ["/images/property-2.jpg", "/images/gallery-4.jpg", "/images/gallery-1.jpg", "/images/gallery-2.jpg"],
    badge: "Hot",
    type: "Apartment",
    yearBuilt: 2021,
    parking: 2,
    description: "Industrial chic meets refined luxury in this expansive downtown loft. Exposed brick, soaring 14-foot ceilings, and floor-to-ceiling windows frame breathtaking views of the Chicago River and skyline. A true urban sanctuary.",
    amenities: ["City Views", "Concierge", "Rooftop Pool", "Fitness Center", "Wine Storage", "In-Unit Laundry", "Smart Home", "Pet Spa"],
    featured: false,
  },
  {
    id: 10,
    title: "Coastal Modern House",
    location: "San Diego, California",
    address: "8112 La Jolla Shores Drive, San Diego, CA 92037",
    price: "$5,890,000",
    priceValue: 5890000,
    beds: 4,
    baths: 4,
    area: "3,900 sqft",
    areaValue: 3900,
    image: "/images/property-5.jpg",
    images: ["/images/property-5.jpg", "/images/gallery-2.jpg", "/images/gallery-1.jpg", "/images/gallery-3.jpg"],
    badge: "Featured",
    type: "House",
    yearBuilt: 2022,
    parking: 2,
    description: "A breath of fresh ocean air in this architect-designed coastal home. Clean lines, natural materials, and walls of glass blur the line between indoors and out. Walk to the beach in minutes from this serene La Jolla retreat.",
    amenities: ["Ocean Views", "Walk to Beach", "Outdoor Shower", "Solar Panels", "Smart Home", "Two-Car Garage", "Garden", "Roof Deck"],
    featured: false,
  },
  {
    id: 11,
    title: "Garden Court Apartment",
    location: "Boston, Massachusetts",
    address: "300 Boylston Street, Unit 12B, Boston, MA 02116",
    price: "$1,890,000",
    priceValue: 1890000,
    beds: 3,
    baths: 2,
    area: "1,850 sqft",
    areaValue: 1850,
    image: "/images/property-3.jpg",
    images: ["/images/property-3.jpg", "/images/gallery-3.jpg", "/images/gallery-4.jpg", "/images/gallery-1.jpg"],
    badge: "New",
    type: "Apartment",
    yearBuilt: 2024,
    parking: 1,
    description: "Refined Back Bay living in this elegantly appointed apartment overlooking the Public Garden. Classic detailing pairs with modern updates — a Smeg-equipped kitchen, restored fireplaces, and a private balcony with leafy views.",
    amenities: ["Garden Views", "Fireplace", "Concierge", "Storage Unit", "Bike Room", "Pet Friendly", "Smart Home", "Bay Window"],
    featured: false,
  },
  {
    id: 12,
    title: "Hillside Modern Villa",
    location: "Scottsdale, Arizona",
    address: "10880 E Desert Cove Drive, Scottsdale, AZ 85259",
    price: "$7,200,000",
    priceValue: 7200000,
    beds: 5,
    baths: 6,
    area: "6,400 sqft",
    areaValue: 6400,
    image: "/images/property-6.jpg",
    images: ["/images/property-6.jpg", "/images/gallery-1.jpg", "/images/gallery-2.jpg", "/images/gallery-4.jpg"],
    badge: "Exclusive",
    type: "Villa",
    yearBuilt: 2023,
    parking: 4,
    description: "Carved into a sun-warmed Sonoran hillside, this villa frames sweeping desert vistas through walls of glass. The negative-edge pool seems to spill into the canyon below, while interior spaces flow effortlessly to terraces, courtyards, and gardens.",
    amenities: ["Infinity Pool", "Desert Views", "Outdoor Kitchen", "Wine Cellar", "Home Theater", "Casita", "Spa", "Solar Panels"],
    featured: true,
  },
  {
    id: 13,
    title: "Suburban Craftsman House",
    location: "Portland, Oregon",
    address: "4421 SW Council Crest Drive, Portland, OR 97201",
    price: "$2,475,000",
    priceValue: 2475000,
    beds: 4,
    baths: 3,
    area: "3,200 sqft",
    areaValue: 3200,
    image: "/images/property-4.jpg",
    images: ["/images/property-4.jpg", "/images/gallery-3.jpg", "/images/gallery-2.jpg", "/images/gallery-1.jpg"],
    badge: "Featured",
    type: "House",
    yearBuilt: 2019,
    parking: 2,
    description: "A beautifully restored Craftsman in one of Portland's most coveted neighborhoods. Original hardwood floors, built-in cabinetry, and a wraparound porch are paired with thoughtful modern updates — a chef's kitchen, spa-style baths, and a finished basement with media room.",
    amenities: ["Original Hardwoods", "Wraparound Porch", "Garden", "Media Room", "Wine Cellar", "Two-Car Garage", "Office", "Mature Landscaping"],
    featured: false,
  },
  {
    id: 14,
    title: "Riverside Penthouse Apartment",
    location: "Seattle, Washington",
    address: "1521 2nd Avenue, PH 32, Seattle, WA 98101",
    price: "$4,650,000",
    priceValue: 4650000,
    beds: 3,
    baths: 3,
    area: "2,950 sqft",
    areaValue: 2950,
    image: "/images/property-2.jpg",
    images: ["/images/property-2.jpg", "/images/gallery-1.jpg", "/images/gallery-3.jpg", "/images/gallery-4.jpg"],
    badge: "Premium",
    type: "Apartment",
    yearBuilt: 2022,
    parking: 2,
    description: "Perched above Elliott Bay, this penthouse apartment offers Olympic Mountain and water views from nearly every room. A 600 sq ft private terrace, gas fireplace, and luxe finishes throughout make this a true urban escape.",
    amenities: ["Water Views", "Mountain Views", "Private Terrace", "Concierge", "Fitness Center", "Wine Storage", "EV Charging", "Smart Home"],
    featured: true,
  },
];

// Property Modal Component
function PropertyModal({ 
  property, 
  isOpen, 
  onClose,
  onCloseAll,
  language,
}: { 
  property: typeof properties[0] | null; 
  isOpen: boolean; 
  onClose: () => void;
  onCloseAll?: () => void;
  language: Language;
}) {
  const t = translations[language];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    setCurrentImageIndex(0);
  }, [property]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft' && property) {
      setCurrentImageIndex(prev => prev === 0 ? property.images.length - 1 : prev - 1);
    }
    if (e.key === 'ArrowRight' && property) {
      setCurrentImageIndex(prev => prev === property.images.length - 1 ? 0 : prev + 1);
    }
  }, [onClose, property]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  if (!isOpen || !property) return null;

  const amenityIcons: Record<string, typeof Waves> = {
    "Infinity Pool": Waves,
    "Pool": Waves,
    "Ocean View": Eye,
    "City Views": Eye,
    "Mountain Views": Mountain,
    "Smart Home": Home,
    "Home Theater": Eye,
    "Media Room": Eye,
    "Wine Cellar": Flame,
    "Wine Storage": Flame,
    "Wine Room": Flame,
    "Gym": Dumbbell,
    "Spa": Sparkles,
    "Hot Tub": Waves,
    "Private Beach Access": Waves,
    "Beach Access": Waves,
    "Ski Access": Mountain,
    "Tennis Court": Award,
    "Fireplace": Flame,
    "Heated Floors": Flame,
    "Home Automation": Home,
    "Security System": Shield,
    "Concierge": Users,
    "Private Elevator": Building2,
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-card rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-y-auto animate-scale-in shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
        >
          <X className="w-5 h-5 text-foreground" />
        </button>

        {/* Image Gallery */}
        <div className="relative h-64 sm:h-96 lg:h-[500px]">
          <Image
            src={property.images[currentImageIndex]}
            alt={property.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Image Navigation */}
          <button
            onClick={() => setCurrentImageIndex(prev => prev === 0 ? property.images.length - 1 : prev - 1)}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </button>
          <button
            onClick={() => setCurrentImageIndex(prev => prev === property.images.length - 1 ? 0 : prev + 1)}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </button>

          {/* Image Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {property.images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentImageIndex ? "w-6 gold-gradient" : "bg-white/50"
                }`}
              />
            ))}
          </div>

          {/* Badge */}
          <div className="absolute top-4 left-4">
            <span className="gold-gradient text-foreground text-sm font-semibold px-4 py-2 rounded-full">
              {property.badge}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 lg:p-10">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                {property.title}
              </h2>
              <p className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-5 h-5 text-[#D4AF37]" />
                {property.address}
              </p>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-2">
              <p className="text-3xl sm:text-4xl font-bold gold-gradient-text">{property.price}</p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                    isFavorite ? "bg-red-500 border-red-500" : "border-border hover:border-[#D4AF37]"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? "fill-white text-white" : "text-foreground"}`} />
                </button>
                <button className="w-10 h-10 rounded-full border-2 border-border flex items-center justify-center hover:border-[#D4AF37] transition-colors">
                  <Share2 className="w-5 h-5 text-foreground" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <div className="bg-secondary rounded-xl p-4 text-center">
              <Bed className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
              <p className="text-lg font-bold text-foreground">{property.beds}</p>
              <p className="text-sm text-muted-foreground">{t.propertyModal.bedrooms}</p>
            </div>
            <div className="bg-secondary rounded-xl p-4 text-center">
              <Bath className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
              <p className="text-lg font-bold text-foreground">{property.baths}</p>
              <p className="text-sm text-muted-foreground">{t.propertyModal.bathrooms}</p>
            </div>
            <div className="bg-secondary rounded-xl p-4 text-center">
              <Square className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
              <p className="text-lg font-bold text-foreground">{property.area}</p>
              <p className="text-sm text-muted-foreground">{t.propertyModal.livingArea}</p>
            </div>
            <div className="bg-secondary rounded-xl p-4 text-center">
              <Car className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
              <p className="text-lg font-bold text-foreground">{property.parking}</p>
              <p className="text-sm text-muted-foreground">{t.propertyModal.parking}</p>
            </div>
          </div>

          {/* Property Details */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">{t.propertyModal.description}</h3>
              <p className="text-muted-foreground leading-relaxed">{property.description}</p>
              
              <div className="mt-6 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4 text-[#D4AF37]" />
                  <span>{t.propertyModal.builtIn} {property.yearBuilt}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Home className="w-4 h-4 text-[#D4AF37]" />
                  <span>{property.type}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">{t.propertyModal.amenities}</h3>
              <div className="grid grid-cols-2 gap-3">
                {property.amenities.map((amenity) => {
                  const IconComponent = amenityIcons[amenity] || CheckCircle2;
                  return (
                    <div key={amenity} className="flex items-center gap-2">
                      <IconComponent className="w-4 h-4 text-[#D4AF37]" />
                      <span className="text-sm text-foreground">{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Actions - both buttons smoothly scroll to Contact section */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border">
            <button
              onClick={() => {
                onClose();
                if (onCloseAll) onCloseAll();
                setTimeout(() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }, 100);
              }}
              className="flex-1 gold-gradient text-foreground py-4 rounded-xl font-semibold hover:opacity-90 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              {t.propertyModal.scheduleViewing}
            </button>
            <button
              onClick={() => {
                onClose();
                if (onCloseAll) onCloseAll();
                setTimeout(() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }, 100);
              }}
              className="flex-1 border-2 border-[#D4AF37] text-foreground py-4 rounded-xl font-semibold hover:bg-[#D4AF37] hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              {t.propertyModal.callAgent}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Exclusive Listings Modal
function ExclusiveListingsModal({ isOpen, onClose, language }: { isOpen: boolean; onClose: () => void; language: Language }) {
  const t = translations[language];
  const [selectedProperty, setSelectedProperty] = useState<typeof properties[0] | null>(null);
  const [filter, setFilter] = useState<string>("All");
  const [priceFilter, setPriceFilter] = useState<string>("Any");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<string>("featured");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const filteredProperties = properties
    .filter(p => filter === "All" || p.type === filter)
    .filter(p => {
      if (priceFilter === "Any") return true;
      if (priceFilter === "Under $5M") return p.priceValue < 5000000;
      if (priceFilter === "Under $10M") return p.priceValue < 10000000;
      if (priceFilter === "$10M - $20M") return p.priceValue >= 10000000 && p.priceValue < 20000000;
      if (priceFilter === "$20M+") return p.priceValue >= 20000000;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "featured") return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      if (sortBy === "price-high") return b.priceValue - a.priceValue;
      if (sortBy === "price-low") return a.priceValue - b.priceValue;
      if (sortBy === "size") return b.areaValue - a.areaValue;
      return 0;
    });

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-[90] flex flex-col bg-background">
        {/* Header */}
        <div className="glass border-b border-border px-4 sm:px-6 lg:px-8 py-4 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full border-2 border-border flex items-center justify-center hover:border-[#D4AF37] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  {t.listingsModal.title} <span className="gold-gradient-text">{t.listingsModal.titleGold}</span>
                </h2>
                <p className="text-sm text-muted-foreground">{filteredProperties.length} {t.listingsModal.available}</p>
              </div>
            </div>
            
            {/* View Toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-colors ${viewMode === "grid" ? "gold-gradient text-foreground" : "bg-secondary text-muted-foreground"}`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-colors ${viewMode === "list" ? "gold-gradient text-foreground" : "bg-secondary text-muted-foreground"}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="border-b border-border px-4 sm:px-6 lg:px-8 py-4 bg-secondary/50">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">{t.listingsModal.filters}</span>
            </div>
            
            {/* Type Filter */}
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 rounded-lg bg-card border border-border text-sm focus:border-[#D4AF37] outline-none cursor-pointer"
            >
              <option value="All">{t.listingsModal.allTypes}</option>
              <option value="Villa">{t.listingsModal.villas}</option>
              <option value="House">{t.listingsModal.houses}</option>
              <option value="Apartment">{t.listingsModal.apartments}</option>
              <option value="Penthouse">{t.listingsModal.penthouses}</option>
              <option value="Mansion">{t.listingsModal.mansions}</option>
              <option value="Estate">{t.listingsModal.estates}</option>
            </select>

            {/* Price Filter */}
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="px-4 py-2 rounded-lg bg-card border border-border text-sm focus:border-[#D4AF37] outline-none cursor-pointer"
            >
              <option value="Any">{t.listingsModal.anyPrice}</option>
              <option value="Under $5M">{t.listingsModal.under5}</option>
              <option value="Under $10M">{t.listingsModal.under10}</option>
              <option value="$10M - $20M">{t.listingsModal.p10to20}</option>
              <option value="$20M+">{t.listingsModal.p20plus}</option>
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-lg bg-card border border-border text-sm focus:border-[#D4AF37] outline-none cursor-pointer"
            >
              <option value="featured">{t.listingsModal.featuredFirst}</option>
              <option value="price-high">{t.listingsModal.priceHigh}</option>
              <option value="price-low">{t.listingsModal.priceLow}</option>
              <option value="size">{t.listingsModal.largest}</option>
            </select>
          </div>
        </div>

        {/* Properties Grid/List */}
        <div className="flex-1 overflow-y-auto">
          {/* Page Hero Banner */}
          <div className="relative overflow-hidden">
            <div className="absolute inset-0">
              <Image
                src="/images/hero-mansion.jpg"
                alt="Exclusive listings"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/70" />
            </div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
              <p className="text-[#D4AF37] text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-3 animate-fade-in">
                {t.listingsModal.eyebrow}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 animate-fade-in-up">
                {t.listingsModal.heroTitleA} <span className="gold-gradient-text">{t.listingsModal.heroTitleGold}</span> {t.listingsModal.heroTitleB}
              </h1>
              <p className="text-white/80 text-base sm:text-lg max-w-2xl mb-6 animate-fade-in-up delay-100">
                {t.listingsModal.heroSubtitle}
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4 animate-fade-in-up delay-200">
                {(() => {
                  const counts = properties.reduce((acc, p) => {
                    acc[p.type] = (acc[p.type] || 0) + 1;
                    return acc;
                  }, {} as Record<string, number>);
                  return Object.entries(counts).map(([type, count]) => (
                    <button
                      key={type}
                      onClick={() => setFilter(type)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all hover:scale-105 ${
                        filter === type
                          ? "gold-gradient text-foreground"
                          : "bg-white/10 backdrop-blur-md text-white border border-white/20 hover:border-[#D4AF37]"
                      }`}
                    >
                      {type}s <span className="opacity-70">· {count}</span>
                    </button>
                  ));
                })()}
                <button
                  onClick={() => setFilter("All")}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all hover:scale-105 ${
                    filter === "All"
                      ? "gold-gradient text-foreground"
                      : "bg-white/10 backdrop-blur-md text-white border border-white/20 hover:border-[#D4AF37]"
                  }`}
                >
                  {t.listingsModal.viewAllBtn}
                </button>
              </div>
            </div>
          </div>

          {/* Properties Listing */}
          <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className={`max-w-7xl mx-auto ${
            viewMode === "grid" 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
              : "flex flex-col gap-6"
          }`}>
            {filteredProperties.map((property, index) => (
              <div
                key={property.id}
                onClick={() => setSelectedProperty(property)}
                className={`group bg-card rounded-2xl overflow-hidden shadow-lg hover-lift cursor-pointer animate-fade-in-up border border-transparent hover:border-[#D4AF37] transition-all ${
                  viewMode === "list" ? "flex flex-col sm:flex-row" : ""
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Image */}
                <div className={`relative overflow-hidden ${viewMode === "list" ? "sm:w-80 h-48 sm:h-auto" : "h-64 sm:h-72"}`}>
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  <div className="absolute top-4 left-4">
                    <span className="gold-gradient text-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
                      {property.badge}
                    </span>
                  </div>
                  
                  <div className="absolute bottom-4 left-4">
                    <p className="text-2xl font-bold text-white">{property.price}</p>
                  </div>

                  <div className="absolute top-4 right-4 flex gap-2">
                    <button 
                      className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Heart className="w-5 h-5 text-white" />
                    </button>
                    <button 
                      className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Eye className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className={`p-6 ${viewMode === "list" ? "flex-1" : ""}`}>
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-[#D4AF37] transition-colors">
                    {property.title}
                  </h3>
                  <p className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
                    <MapPin className="w-4 h-4 text-[#D4AF37]" />
                    {property.location}
                  </p>

                  {viewMode === "list" && (
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {property.description}
                    </p>
                  )}

                  <div className="flex items-center gap-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Bed className="w-4 h-4 text-[#D4AF37]" />
                      <span>{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Bath className="w-4 h-4 text-[#D4AF37]" />
                      <span>{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Square className="w-4 h-4 text-[#D4AF37]" />
                      <span>{property.area}</span>
                    </div>
                  </div>

                  {viewMode === "list" && (
                    <button className="mt-4 gold-gradient text-foreground px-6 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-2">
                      {t.properties.viewDetails}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
          </div>
        </div>
      </div>

      {/* Property Detail Modal */}
      <PropertyModal
        property={selectedProperty}
        isOpen={!!selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onCloseAll={() => {
          setSelectedProperty(null);
          onClose();
        }}
        language={language}
      />
    </>
  );
}

// Property Card Component with click handler
function PropertyCard({ 
  property, 
  index, 
  onSelect,
  language,
}: { 
  property: typeof properties[0]; 
  index: number;
  onSelect: (property: typeof properties[0]) => void;
  language: Language;
}) {
  const t = translations[language];
  const { ref, isInView } = useInView();
  
  return (
    <div
      ref={ref}
      onClick={() => onSelect(property)}
      className={`group bg-card rounded-2xl overflow-hidden shadow-lg hover-lift cursor-pointer border border-transparent hover:border-[#D4AF37] transition-all ${
        isInView ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className="relative h-64 sm:h-72 overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Badge */}
        <div className="absolute top-4 left-4">
          <span className="gold-gradient text-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
            {property.badge}
          </span>
        </div>
        
        {/* Price */}
        <div className="absolute bottom-4 left-4">
          <p className="text-2xl font-bold text-white">{property.price}</p>
        </div>
        
        {/* Actions */}
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <Heart className="w-5 h-5 text-white" />
          </button>
          <button 
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <Eye className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-[#D4AF37] transition-colors">
          {property.title}
        </h3>
        <p className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
          <MapPin className="w-4 h-4 text-[#D4AF37]" />
          {property.location}
        </p>

        {/* Features */}
        <div className="flex items-center gap-4 pt-4 border-t border-border">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Bed className="w-4 h-4 text-[#D4AF37]" />
            <span>{property.beds} {t.properties.beds}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Bath className="w-4 h-4 text-[#D4AF37]" />
            <span>{property.baths} {t.properties.baths}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Square className="w-4 h-4 text-[#D4AF37]" />
            <span>{property.area}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Featured Properties Section with Functional Search Filters
function FeaturedProperties({ 
  onSelectProperty, 
  searchFilters,
  onClearFilters,
  language,
}: { 
  onSelectProperty: (property: typeof properties[0]) => void;
  searchFilters: SearchFilters;
  onClearFilters: () => void;
  language: Language;
}) {
  const t = translations[language];
  const { ref, isInView } = useInView();
  
  // Filter properties based on search
  const filteredProperties = properties.filter(property => {
    // Location filter (case-insensitive partial match)
    const locationMatch = !searchFilters.location || 
      property.location.toLowerCase().includes(searchFilters.location.toLowerCase()) ||
      property.address.toLowerCase().includes(searchFilters.location.toLowerCase());
    
    // Type filter
    const typeMatch = searchFilters.type === "All Types" || property.type === searchFilters.type;
    
    // Price filter
    let priceMatch = true;
    if (searchFilters.price === "$1M - $10M") {
      priceMatch = property.priceValue >= 1000000 && property.priceValue < 10000000;
    } else if (searchFilters.price === "$10M - $20M") {
      priceMatch = property.priceValue >= 10000000 && property.priceValue < 20000000;
    } else if (searchFilters.price === "$20M+") {
      priceMatch = property.priceValue >= 20000000;
    }
    
    return locationMatch && typeMatch && priceMatch;
  });

  const hasActiveFilters = searchFilters.location || searchFilters.type !== "All Types" || searchFilters.price !== "Any Price";
  
  return (
  <section id="properties" className="py-20 sm:py-28 bg-secondary scroll-mt-20">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  {/* Header */}
  <div ref={ref} className={`text-center mb-16 ${isInView ? "animate-fade-in-up" : "opacity-0"}`}>
  <p className="text-[#D4AF37] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
  {t.properties.eyebrow}
  </p>
  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
  {t.properties.titleA} <span className="gold-gradient-text">{t.properties.titleGold}</span>
  </h2>
  <p className="text-muted-foreground max-w-2xl mx-auto">
  {t.properties.subtitle}
  </p>
  </div>

  {/* Active Filters Display */}
  {hasActiveFilters && (
    <div className="mb-8 flex flex-wrap items-center justify-center gap-3 animate-fade-in">
      <span className="text-sm text-muted-foreground">{t.properties.showingFor}</span>
      {searchFilters.location && (
        <span className="px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] rounded-full text-sm font-medium">
          {searchFilters.location}
        </span>
      )}
      {searchFilters.type !== "All Types" && (
        <span className="px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] rounded-full text-sm font-medium">
          {searchFilters.type}
        </span>
      )}
      {searchFilters.price !== "Any Price" && (
        <span className="px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] rounded-full text-sm font-medium">
          {searchFilters.price}
        </span>
      )}
      <button 
        onClick={onClearFilters}
        className="px-3 py-1 bg-secondary border border-border text-muted-foreground rounded-full text-sm font-medium hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
      >
        {t.properties.clearAll}
      </button>
    </div>
  )}
  
  {/* Properties Grid or No Results */}
  {filteredProperties.length > 0 ? (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {filteredProperties.map((property, index) => (
    <PropertyCard
    key={property.id}
    property={property}
    index={index}
    onSelect={onSelectProperty}
    language={language}
    />
    ))}
    </div>
  ) : (
    <div className="text-center py-16 animate-fade-in">
      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
        <Search className="w-10 h-10 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-2">{t.properties.noneTitle}</h3>
      <p className="text-muted-foreground mb-6">
        {t.properties.noneSubtitle}
      </p>
      <button
        onClick={onClearFilters}
        className="gold-gradient text-foreground px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
      >
        {t.properties.viewAll}
      </button>
    </div>
  )}
  
  {/* View All Button */}
  {filteredProperties.length > 0 && !hasActiveFilters && (
    <div className="text-center mt-12">
    <a
    href="#contact"
    className="group inline-flex items-center gap-2 border-2 border-[#D4AF37] text-foreground px-8 py-3 rounded-full font-semibold hover:bg-[#D4AF37] hover:text-foreground transition-all"
    >
    {t.properties.viewAll}
    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
    </a>
    </div>
  )}
  </div>
  </section>
  );
  }

// About Section
function About({ language }: { language: Language }) {
  const t = translations[language];
  const { ref, isInView } = useInView();

  return (
    <section id="about" className="py-20 sm:py-28 bg-card scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            ref={ref}
            className={`relative ${isInView ? "animate-slide-in-left" : "opacity-0"}`}
          >
            <div className="relative rounded-2xl overflow-hidden">
<Image
src="/images/about-team.jpg"
alt="Our professional team"
width={600}
height={500}
className="object-cover w-full h-auto"
style={{ minHeight: '400px' }}
/>
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 glass rounded-2xl p-6 shadow-xl max-w-[200px] hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 gold-gradient rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">15+</p>
                  <p className="text-sm text-muted-foreground">{t.about.yearsBadge}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className={`${isInView ? "animate-slide-in-right" : "opacity-0"}`}>
            <p className="text-[#D4AF37] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              {t.about.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              {t.about.titleA} <span className="gold-gradient-text">{t.about.titleGold}</span> {t.about.titleB}
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              {t.about.p1}
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              {t.about.p2}
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                t.about.feature1,
                t.about.feature2,
                t.about.feature3,
                t.about.feature4,
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                  <span className="text-foreground font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 gold-gradient text-foreground px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
            >
              {t.about.cta}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Services Data with detailed content
const services = [
  {
    icon: Home,
    title: "Property Sales",
    description:
      "Expert guidance through the entire selling process, from valuation to closing.",
    fullDescription: "Our property sales service provides comprehensive support from initial consultation to final closing. We handle professional photography, virtual tours, strategic marketing campaigns, and targeted exposure to qualified buyers. Our team negotiates the best terms and manages all paperwork, ensuring a seamless transaction.",
    features: ["Professional Photography & Staging", "Global Marketing Campaign", "Price Strategy & Negotiation", "Transaction Management", "Legal Documentation Support"],
  },
  {
    icon: Search,
    title: "Property Search",
    description:
      "Personalized property search services tailored to your unique preferences.",
    fullDescription: "Our dedicated search team works exclusively on your behalf to find properties that match your exact criteria. We provide access to off-market listings, preview properties before they hit the market, and arrange private viewings at your convenience.",
    features: ["Off-Market Access", "Personalized Property Matching", "Private Viewings", "Market Analysis Reports", "Due Diligence Support"],
  },
  {
    icon: Building2,
    title: "Investment Advisory",
    description:
      "Strategic investment advice to maximize your real estate portfolio returns.",
    fullDescription: "Our investment advisory team provides data-driven insights and strategic recommendations to help you build and optimize your real estate portfolio. We analyze market trends, identify high-growth opportunities, and structure deals for maximum returns.",
    features: ["Portfolio Analysis", "Market Trend Reports", "ROI Projections", "Tax Optimization Strategies", "Exit Strategy Planning"],
  },
  {
    icon: Users,
    title: "Relocation Services",
    description:
      "Comprehensive relocation support for seamless transitions to new homes.",
    fullDescription: "Moving to a new city or country? Our relocation specialists handle every detail of your move. From neighborhood orientation to school enrollment and utility setup, we ensure your transition is smooth and stress-free.",
    features: ["City Orientation Tours", "School & Healthcare Research", "Utility & Service Setup", "Moving Coordination", "Cultural Integration Support"],
  },
  {
    icon: Shield,
    title: "Property Management",
    description:
      "Full-service property management for your luxury real estate investments.",
    fullDescription: "Protect and grow your investment with our premium property management services. We handle tenant screening, rent collection, maintenance coordination, and regular inspections to keep your property in pristine condition.",
    features: ["Tenant Screening & Placement", "Rent Collection", "24/7 Maintenance Support", "Financial Reporting", "Property Inspections"],
  },
  {
    icon: Sparkles,
    title: "Interior Design",
    description:
      "Connect with world-class designers to transform your new property.",
    fullDescription: "Partner with renowned interior designers to create spaces that reflect your personal style. From initial concept to final installation, our design team brings your vision to life with bespoke furnishings and custom finishes.",
    features: ["Design Consultation", "3D Visualization", "Custom Furniture Sourcing", "Art & Accessory Curation", "Project Management"],
  },
];

// Service Modal Component
function ServiceModal({ 
  service, 
  isOpen, 
  onClose,
  language,
}: { 
  service: typeof services[0] | null; 
  isOpen: boolean; 
  onClose: () => void;
  language: Language;
}) {
  const t = translations[language];
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen || !service) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      />
      
      {/* Modal Content - Pure black background with bright white text for clear readability */}
      <div className="relative bg-black rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in shadow-2xl border border-[#D4AF37]/30">
        {/* Decorative gradient accent */}
        <div className="absolute top-0 left-0 right-0 h-1 gold-gradient rounded-t-3xl" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D4AF37] hover:scale-110 transition-all group"
        >
          <X className="w-5 h-5 text-white group-hover:text-black group-hover:rotate-90 transition-transform" />
        </button>

        {/* Header */}
        <div className="p-8 pb-0">
          <div className="w-16 h-16 gold-gradient rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-[#D4AF37]/20">
            <service.icon className="w-8 h-8 text-black" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            {t.services.items.find(i => i.title === service.title)?.title ?? service.title}
          </h2>
          <p className="text-white/85 leading-relaxed text-lg">
            {t.services.items.find(i => i.title === service.title)?.fullDescription ?? service.fullDescription}
          </p>
        </div>

        {/* Features */}
        <div className="p-8">
          <h3 className="text-lg font-bold text-[#D4AF37] mb-4 tracking-wide uppercase text-sm">{t.services.included}</h3>
          <div className="space-y-3">
            {(t.services.items.find(i => i.title === service.title)?.features ?? service.features).map((feature, index) => (
              <div 
                key={feature} 
                className="flex items-center gap-3 p-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 hover:border-[#D4AF37]/40 transition-all animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <span className="text-white">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 pt-0">
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => {
                onClose();
                setTimeout(() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }, 100);
              }}
              className="flex-1 gold-gradient text-black py-4 rounded-xl font-semibold hover:opacity-90 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              {t.services.getStarted}
            </button>
            <button
              onClick={() => {
                onClose();
                setTimeout(() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }, 100);
              }}
              className="flex-1 border-2 border-[#D4AF37] text-white py-4 rounded-xl font-semibold hover:bg-[#D4AF37] hover:text-black hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              {t.services.callUs}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Services Section with Modal
function Services({ language }: { language: Language }) {
  const t = translations[language];
  const { ref, isInView } = useInView();
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <>
      <section id="services" className="py-20 sm:py-28 bg-luxury-black text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div ref={ref} className={`text-center mb-16 ${isInView ? "animate-fade-in-up" : "opacity-0"}`}>
            <p className="text-[#D4AF37] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              {t.services.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              {t.services.titleA} <span className="gold-gradient-text">{t.services.titleGold}</span>
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              {t.services.subtitle}
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                onClick={() => setSelectedService(service)}
                className={`group glass-dark rounded-2xl p-8 hover-lift cursor-pointer border border-transparent hover:border-[#D4AF37]/50 transition-all ${
                  isInView ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 gold-gradient rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <service.icon className="w-7 h-7 text-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#D4AF37] transition-colors">{t.services.items[index]?.title ?? service.title}</h3>
                <p className="text-white/70 leading-relaxed">{t.services.items[index]?.description ?? service.description}</p>
                <button className="mt-4 text-[#D4AF37] text-sm font-semibold inline-flex items-center gap-1 transition-all group-hover:gap-2">
                  {t.services.learnMore} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Modal */}
      <ServiceModal
        service={selectedService}
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        language={language}
      />
    </>
  );
}

// Enhanced Property Categories Data with rich details for modal
const categories = [
  { 
    icon: Castle, 
    name: "Mansions", 
    count: "45+ Properties",
    description: "Grand estates with expansive grounds and architectural excellence",
    image: "/images/property-3.jpg",
    priceRange: "$15M - $50M+",
    tagline: "Grand Living, Reimagined",
    detailedDescription: "Our mansion collection represents the pinnacle of residential architecture — sprawling estates where every detail has been considered, every material hand-selected, and every space designed for both grandeur and warmth. From Tuscan-inspired villas to contemporary masterworks, these are homes meant to be lived in, entertained in, and passed down.",
    features: [
      "10,000+ sqft of living space",
      "Private gated grounds (2-10 acres)",
      "Guest houses & staff quarters",
      "Multiple entertaining venues",
      "Designer chef's kitchens",
      "Cinema, gym, wine cellar",
    ],
    avgSize: "12,000 sqft",
    avgLandSize: "3.5 acres",
    typicalBeds: "7-10",
    popularLocations: ["Beverly Hills", "Greenwich", "Bel Air", "Hamptons"],
  },
  { 
    icon: Building2, 
    name: "Penthouses", 
    count: "32+ Properties",
    description: "Sky-high luxury with panoramic views and exclusive amenities",
    image: "/images/property-2.jpg",
    priceRange: "$8M - $30M",
    tagline: "Above It All",
    detailedDescription: "Penthouses redefine urban living — perched at the top of the city's most coveted addresses, with 360-degree views, private elevator access, and amenities that rival five-star resorts. Whether overlooking Central Park or Elliott Bay, every penthouse in our collection offers an unmatched lifestyle in the sky.",
    features: [
      "Private elevator entrances",
      "Wrap-around terraces",
      "Floor-to-ceiling windows",
      "Concierge & valet service",
      "Building amenity access",
      "Smart-home automation",
    ],
    avgSize: "4,500 sqft",
    avgLandSize: "N/A — Top Floor",
    typicalBeds: "3-5",
    popularLocations: ["Manhattan", "Chicago", "Seattle", "Miami Beach"],
  },
  { 
    icon: Home, 
    name: "Villas", 
    count: "78+ Properties",
    description: "Private retreats featuring modern design and outdoor living",
    image: "/images/property-1.jpg",
    priceRange: "$5M - $25M",
    tagline: "Indoor-Outdoor Sanctuary",
    detailedDescription: "Our villa collection blurs the line between architecture and landscape. Walls of glass open to lush gardens, infinity pools, and outdoor kitchens. Whether oceanfront in Malibu, hillside in Scottsdale, or lakefront in Tahoe, each villa is designed around the way you actually want to live.",
    features: [
      "Resort-style pools & spas",
      "Outdoor kitchens & lounges",
      "Smart-home integration",
      "Solar & sustainable features",
      "Open-plan living areas",
      "Multi-car garages",
    ],
    avgSize: "6,000 sqft",
    avgLandSize: "0.5-2 acres",
    typicalBeds: "4-6",
    popularLocations: ["Malibu", "Scottsdale", "Lake Tahoe", "Miami Beach"],
  },
  { 
    icon: TreePine, 
    name: "Estates", 
    count: "28+ Properties",
    description: "Country properties with acreage and privacy for refined living",
    image: "/images/property-6.jpg",
    priceRange: "$10M - $40M",
    tagline: "Privacy & Provenance",
    detailedDescription: "Estates are for those who value land, legacy, and absolute privacy. These rural and exurban properties offer working vineyards, equestrian facilities, ski-in/ski-out access, or simply hundreds of acres of pure quiet. Each is a self-contained world — a place to retreat, gather family, and put down deep roots.",
    features: [
      "5-200+ acre parcels",
      "Equestrian or vineyard ready",
      "Guest houses & caretaker quarters",
      "Ski, lake, or water access",
      "Stables, courts, and trails",
      "Year-round usability",
    ],
    avgSize: "9,500 sqft",
    avgLandSize: "25 acres",
    typicalBeds: "5-8",
    popularLocations: ["Aspen", "Napa Valley", "Hudson Valley", "Jackson Hole"],
  },
];

// Category Modal - smooth animations, detailed content
function CategoryModal({ 
  category, 
  isOpen, 
  onClose,
  onOpenListings,
  language,
}: { 
  category: typeof categories[0] | null; 
  isOpen: boolean; 
  onClose: () => void;
  onOpenListings: () => void;
  language: Language;
}) {
  const t = translations[language];
  const tCat = category ? t.categoriesSection.items.find(i => i.name === category.name || categories.indexOf(category) === t.categoriesSection.items.indexOf(i as any)) : null;
  const catIdx = category ? categories.indexOf(category) : -1;
  const trCat = catIdx >= 0 ? t.categoriesSection.items[catIdx] : null;
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen || !category) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop with smooth blur */}
      <div 
        className="absolute inset-0 bg-black/85 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      />
      
      {/* Modal Content - elegant card with smooth scale-in animation */}
      <div className="relative bg-card rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto animate-scale-in shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-[#D4AF37] hover:scale-110 transition-all shadow-lg group"
        >
          <X className="w-5 h-5 text-foreground group-hover:rotate-90 transition-transform" />
        </button>

        {/* Hero Image with overlay content */}
        <div className="relative h-64 sm:h-80 overflow-hidden">
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover animate-scale-in"
            style={{ animationDuration: '1.2s' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
          
          {/* Hero content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
            <div className="flex items-center gap-4 mb-3 animate-fade-in-up">
              <div className="w-14 h-14 gold-gradient rounded-xl flex items-center justify-center shadow-lg">
                <category.icon className="w-7 h-7 text-foreground" />
              </div>
              <div>
                <p className="text-[#D4AF37] text-xs font-semibold tracking-[0.2em] uppercase">
                  {trCat?.tagline ?? category.tagline}
                </p>
                <h2 className="text-2xl sm:text-4xl font-bold text-white">
                  {trCat?.name ?? category.name}
                </h2>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 animate-fade-in-up delay-100">
              <span className="px-3 py-1 bg-[#D4AF37]/20 backdrop-blur-sm border border-[#D4AF37]/40 text-[#D4AF37] rounded-full text-xs sm:text-sm font-semibold">
                {category.count}
              </span>
              <span className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-full text-xs sm:text-sm font-semibold">
                {category.priceRange}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 lg:p-10">
          {/* Description */}
          <div className="mb-8 animate-fade-in-up delay-200">
            <p className="text-foreground/85 text-base sm:text-lg leading-relaxed">
              {trCat?.detailedDescription ?? category.detailedDescription}
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8 animate-fade-in-up delay-300">
            <div className="bg-secondary rounded-xl p-4 text-center hover:scale-105 transition-transform">
              <Square className="w-5 h-5 text-[#D4AF37] mx-auto mb-2" />
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{t.categoriesSection.avgSize}</p>
              <p className="text-sm sm:text-base font-bold text-foreground">{category.avgSize}</p>
            </div>
            <div className="bg-secondary rounded-xl p-4 text-center hover:scale-105 transition-transform">
              <Trees className="w-5 h-5 text-[#D4AF37] mx-auto mb-2" />
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{t.categoriesSection.land}</p>
              <p className="text-sm sm:text-base font-bold text-foreground">{category.avgLandSize}</p>
            </div>
            <div className="bg-secondary rounded-xl p-4 text-center hover:scale-105 transition-transform">
              <Bed className="w-5 h-5 text-[#D4AF37] mx-auto mb-2" />
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{t.categoriesSection.bedroomsLabel}</p>
              <p className="text-sm sm:text-base font-bold text-foreground">{category.typicalBeds}</p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mb-8 animate-fade-in-up delay-400">
            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <Sparkle className="w-5 h-5 text-[#D4AF37]" />
              {t.categoriesSection.signatureFeatures}
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {(trCat?.features ?? category.features).map((feature, index) => (
                <div 
                  key={feature}
                  className="flex items-center gap-3 p-3 bg-secondary rounded-xl hover:bg-secondary/70 hover:translate-x-1 transition-all animate-fade-in-up"
                  style={{ animationDelay: `${(index * 60) + 400}ms` }}
                >
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                  <span className="text-foreground text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Locations */}
          <div className="mb-8 animate-fade-in-up delay-500">
            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#D4AF37]" />
              {t.categoriesSection.popularLocations}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.popularLocations.map((location, index) => (
                <span 
                  key={location}
                  className="px-4 py-2 bg-secondary border border-border rounded-full text-sm font-medium text-foreground hover:border-[#D4AF37] hover:text-[#D4AF37] hover:scale-105 transition-all cursor-default animate-fade-in-up"
                  style={{ animationDelay: `${(index * 80) + 500}ms` }}
                >
                  <MapPin className="w-3.5 h-3.5 inline-block mr-1 text-[#D4AF37]" />
                  {location}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border animate-fade-in-up delay-500">
            <button
              onClick={() => {
                onClose();
                setTimeout(() => onOpenListings(), 200);
              }}
              className="flex-1 gold-gradient text-foreground py-4 rounded-xl font-semibold hover:opacity-90 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <Eye className="w-5 h-5" />
              {t.categoriesSection.browse} {trCat?.name ?? category.name}
            </button>
            <button
              onClick={() => {
                onClose();
                setTimeout(() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }, 200);
              }}
              className="flex-1 border-2 border-[#D4AF37] text-foreground py-4 rounded-xl font-semibold hover:bg-[#D4AF37] hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              {t.categoriesSection.contactAgent}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Enhanced Property Categories Section with Learn More modal
function PropertyCategories({ onOpenListings, language }: { onOpenListings: () => void; language: Language }) {
  const t = translations[language];
  const { ref, isInView } = useInView();
  const [selectedCategory, setSelectedCategory] = useState<typeof categories[0] | null>(null);

  return (
    <>
      <section className="py-20 sm:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div ref={ref} className={`text-center mb-16 ${isInView ? "animate-fade-in-up" : "opacity-0"}`}>
            <p className="text-[#D4AF37] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              {t.categoriesSection.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t.categoriesSection.titleA} <span className="gold-gradient-text">{t.categoriesSection.titleGold}</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t.categoriesSection.subtitle}
            </p>
          </div>

          {/* Enhanced Categories Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div
                key={category.name}
                onClick={() => setSelectedCategory(category)}
                className={`group relative bg-card rounded-2xl overflow-hidden hover-lift cursor-pointer ${
                  isInView ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20 group-hover:from-black group-hover:via-black/70 transition-all" />
                </div>

                {/* Content */}
                <div className="relative p-6 h-80 flex flex-col justify-end">
                  <div className="w-14 h-14 mb-4 rounded-xl gold-gradient flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg">
                    <category.icon className="w-7 h-7 text-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{t.categoriesSection.items[index]?.name ?? category.name}</h3>
                  <p className="text-[#D4AF37] text-sm font-semibold mb-2">{category.count}</p>
                  <p className="text-white/70 text-sm mb-3 line-clamp-2">{t.categoriesSection.items[index]?.description ?? category.description}</p>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white/60 text-xs">{category.priceRange}</span>
                  </div>
                  {/* Always-visible Learn More button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCategory(category);
                    }}
                    className="w-full gold-gradient text-foreground py-2.5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 group-hover:gap-3 transition-all shadow-lg"
                  >
                    {t.categoriesSection.learnMore}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Detail Modal */}
      <CategoryModal
        category={selectedCategory}
        isOpen={!!selectedCategory}
        onClose={() => setSelectedCategory(null)}
        onOpenListings={onOpenListings}
        language={language}
      />
    </>
  );
}

// Why Choose Us Section
function WhyChooseUs({ language }: { language: Language }) {
  const t = translations[language];
  const { ref, isInView } = useInView();

  const reasons = [
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognized as the top luxury real estate agency for 5 consecutive years.",
    },
    {
      icon: Shield,
      title: "Trusted & Secure",
      description: "Complete confidentiality and security in every transaction we handle.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Industry veterans with decades of combined luxury real estate experience.",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock dedicated support for all your real estate needs.",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div ref={ref} className={`${isInView ? "animate-slide-in-left" : "opacity-0"}`}>
            <p className="text-[#D4AF37] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              {t.why.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              {t.why.titleA} <span className="gold-gradient-text">{t.why.titleGold}</span> {t.why.titleB}
            </h2>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              {t.why.subtitle}
            </p>

            <div className="grid gap-6">
              {reasons.map((reason, index) => {
                const trReason = t.why.items[index];
                return (
                <div
                  key={reason.title}
                  className={`group flex gap-5 p-4 rounded-xl hover:bg-secondary transition-colors cursor-pointer ${isInView ? "animate-fade-in-up" : "opacity-0"}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 flex-shrink-0 gold-gradient rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <reason.icon className="w-7 h-7 text-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-[#D4AF37] transition-colors">{trReason?.title ?? reason.title}</h3>
                    <p className="text-muted-foreground">{trReason?.description ?? reason.description}</p>
                  </div>
                </div>
              );})}
            </div>
          </div>

          {/* Image Grid */}
          <div className={`grid grid-cols-2 gap-4 ${isInView ? "animate-slide-in-right" : "opacity-0"}`}>
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden h-48 group cursor-pointer">
                <Image
                  src="/images/gallery-1.jpg"
                  alt="Luxury living room"
                  width={300}
                  height={200}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-64 group cursor-pointer">
                <Image
                  src="/images/gallery-2.jpg"
                  alt="Luxury bedroom"
                  width={300}
                  height={260}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="rounded-2xl overflow-hidden h-64 group cursor-pointer">
                <Image
                  src="/images/gallery-3.jpg"
                  alt="Luxury kitchen"
                  width={300}
                  height={260}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-48 group cursor-pointer">
                <Image
                  src="/images/gallery-4.jpg"
                  alt="Luxury bathroom"
                  width={300}
                  height={200}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Testimonials Data
const testimonials = [
  {
    name: "Alexandra Sterling",
    role: "CEO, Sterling Enterprises",
    image: "/images/gallery-1.jpg",
    content:
      "Prestige Estates exceeded all expectations. Their attention to detail and understanding of luxury living is unparalleled. They found us the perfect estate in record time.",
    rating: 5,
  },
  {
    name: "Marcus Chen",
    role: "Tech Entrepreneur",
    image: "/images/gallery-2.jpg",
    content:
      "Working with this team was a remarkable experience. Their market knowledge and discretion made the entire process seamless. Highly recommended for anyone seeking the extraordinary.",
    rating: 5,
  },
  {
    name: "Isabella Romano",
    role: "Fashion Designer",
    image: "/images/gallery-3.jpg",
    content:
      "From the first consultation to closing, the service was impeccable. They truly understand the meaning of luxury and delivered a home that reflects our lifestyle perfectly.",
    rating: 5,
  },
];

// Testimonials Section
function Testimonials({ language }: { language: Language }) {
  const t = translations[language];
  const { ref, isInView } = useInView();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-luxury-black text-white overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className={`text-center mb-16 ${isInView ? "animate-fade-in-up" : "opacity-0"}`}>
          <p className="text-[#D4AF37] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            {t.testimonials.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            {t.testimonials.titleA} <span className="gold-gradient-text">{t.testimonials.titleGold}</span> {t.testimonials.titleB}
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            {t.testimonials.subtitle}
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className={`relative max-w-4xl mx-auto ${isInView ? "animate-fade-in" : "opacity-0"}`}>
          {testimonials.map((testimonial, index) => {
            const tr = t.testimonials.items[index];
            return (
            <div
              key={testimonial.name}
              className={`transition-all duration-500 ${
                index === activeIndex
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 absolute inset-0 translate-x-full"
              }`}
            >
              <div className="glass-dark rounded-3xl p-8 sm:p-12 text-center">
                <Quote className="w-12 h-12 text-[#D4AF37] mx-auto mb-6" />
                <p className="text-xl sm:text-2xl font-light leading-relaxed mb-8">
                  &ldquo;{tr?.content ?? testimonial.content}&rdquo;
                </p>
                <div className="flex items-center justify-center gap-1 mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>
                <div>
                  <p className="text-lg font-bold">{tr?.name ?? testimonial.name}</p>
                  <p className="text-white/60">{tr?.role ?? testimonial.role}</p>
                </div>
              </div>
            </div>
          );})}

          {/* Navigation Arrows */}
          <button
            onClick={() => setActiveIndex((prev) => prev === 0 ? testimonials.length - 1 : prev - 1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-12 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setActiveIndex((prev) => prev === testimonials.length - 1 ? 0 : prev + 1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-12 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === activeIndex ? "gold-gradient w-8" : "bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Gallery Section with Image Slider and Modal
function Gallery({ language }: { language: Language }) {
  const t = translations[language];
  const { ref, isInView } = useInView();
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const galleryImages = [
    { src: "/images/gallery-1.jpg", alt: "Luxury living room", span: "md:col-span-2" },
    { src: "/images/gallery-2.jpg", alt: "Elegant bedroom", span: "" },
    { src: "/images/gallery-3.jpg", alt: "Gourmet kitchen", span: "" },
    { src: "/images/gallery-4.jpg", alt: "Spa bathroom", span: "" },
    { src: "/images/property-1.jpg", alt: "Modern villa exterior", span: "" },
    { src: "/images/property-4.jpg", alt: "Beachfront property", span: "md:col-span-2" },
  ];

  const goToPrevious = useCallback(() => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(prev => prev === 0 ? galleryImages.length - 1 : (prev ?? 0) - 1);
    }
  }, [selectedImageIndex, galleryImages.length]);

  const goToNext = useCallback(() => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(prev => prev === galleryImages.length - 1 ? 0 : (prev ?? 0) + 1);
    }
  }, [selectedImageIndex, galleryImages.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === 'Escape') setSelectedImageIndex(null);
      if (e.key === 'ArrowLeft') goToPrevious();
      if (e.key === 'ArrowRight') goToNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, goToPrevious, goToNext]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedImageIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedImageIndex]);

  return (
    <>
      <section className="py-20 sm:py-28 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div ref={ref} className={`text-center mb-16 ${isInView ? "animate-fade-in-up" : "opacity-0"}`}>
            <p className="text-[#D4AF37] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              {t.gallery.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t.gallery.titleA} <span className="gold-gradient-text">{t.gallery.titleGold}</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t.gallery.subtitle}
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={image.src}
                onClick={() => setSelectedImageIndex(index)}
                className={`relative group overflow-hidden rounded-2xl cursor-pointer ${
                  image.span ? image.span : ""
                } ${index === 0 || index === 5 ? "h-64 md:h-80" : "h-48 md:h-64"} ${isInView ? "animate-scale-in" : "opacity-0"}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-all transform group-hover:scale-100 scale-75 flex flex-col items-center">
                    <Eye className="w-8 h-8 text-white mb-2" />
                    <span className="text-white font-semibold">{t.gallery.viewFull}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal with Slider */}
      {selectedImageIndex !== null && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 animate-fade-in"
        >
          {/* Close Button */}
          <button
            onClick={() => setSelectedImageIndex(null)}
            className="absolute top-4 right-4 z-20 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/30 hover:rotate-90 transition-all"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Previous Arrow */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D4AF37] hover:scale-110 transition-all group"
          >
            <ChevronLeft className="w-8 h-8 text-white group-hover:text-foreground transition-colors" />
          </button>

          {/* Next Arrow */}
          <button
            onClick={goToNext}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D4AF37] hover:scale-110 transition-all group"
          >
            <ChevronRight className="w-8 h-8 text-white group-hover:text-foreground transition-colors" />
          </button>

          {/* Image Container */}
          <div 
            className="relative max-w-5xl max-h-[80vh] w-full h-full mx-16 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[selectedImageIndex].src}
              alt={galleryImages[selectedImageIndex].alt}
              fill
              className="object-contain"
            />
          </div>

          {/* Image Counter */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
            <span className="text-white/70 text-sm font-medium">
              {selectedImageIndex + 1} / {galleryImages.length}
            </span>
          </div>

          {/* Thumbnail Navigation */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === selectedImageIndex ? "w-8 gold-gradient" : "bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}

// CTA Banner Section - Updated to link to Contact and Listings
function CTABanner({ onScrollToContact, onOpenListings, language }: { onScrollToContact: () => void; onOpenListings: () => void; language: Language }) {
  const t = translations[language];
  const { ref, isInView } = useInView();

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-mansion.jpg"
          alt="Luxury property"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div ref={ref} className={`relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center ${isInView ? "animate-fade-in-up" : "opacity-0"}`}>
        <p className="text-[#D4AF37] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
          {t.cta.eyebrow}
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          {t.cta.titleA} <span className="gold-gradient-text">{t.cta.titleGold}</span>
        </h2>
        <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
          {t.cta.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onScrollToContact}
            className="group gold-gradient text-foreground px-8 py-4 rounded-full font-semibold hover:opacity-90 hover:scale-105 transition-all inline-flex items-center justify-center gap-2"
          >
            {t.cta.schedule}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </button>
          <button
            onClick={onOpenListings}
            className="group border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-foreground hover:scale-105 transition-all inline-flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            {t.cta.viewListings}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}

// Contact Form Section
function ContactSection({ language }: { language: Language }) {
  const t = translations[language];
  const { ref, isInView } = useInView();
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("sending");
    setTimeout(() => {
      setFormStatus("sent");
      setTimeout(() => setFormStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-secondary scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div ref={ref} className={`${isInView ? "animate-slide-in-left" : "opacity-0"}`}>
            <p className="text-[#D4AF37] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              {t.contact.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              {t.contact.titleA} <span className="gold-gradient-text">{t.contact.titleGold}</span>
            </h2>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              {t.contact.subtitle}
            </p>

            <div className="space-y-6 mb-10">
              <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-card transition-colors cursor-pointer">
                <div className="w-12 h-12 gold-gradient rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">{t.contact.office}</h3>
                  <p className="text-muted-foreground">
                    {t.contact.officeAddress}
                    <br />
                    {t.contact.officeAddress2}
                  </p>
                </div>
              </div>
              <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-card transition-colors cursor-pointer">
                <div className="w-12 h-12 gold-gradient rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">{t.contact.phone}</h3>
                  <p className="text-muted-foreground">
                    +1 (234) 567-890
                    <br />
                    +1 (234) 567-891
                  </p>
                </div>
              </div>
              <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-card transition-colors cursor-pointer">
                <div className="w-12 h-12 gold-gradient rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">{t.contact.email}</h3>
                  <p className="text-muted-foreground">
                    info@prestigeestates.com
                    <br />
                    sales@prestigeestates.com
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-12 h-12 rounded-full border-2 border-border flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] hover:scale-110 transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className={`${isInView ? "animate-slide-in-right" : "opacity-0"}`}>
            <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-xl">
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    {t.contact.firstName}
                  </label>
                  <input
                    type="text"
                    placeholder="John"
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-[#D4AF37] focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    {t.contact.lastName}
                  </label>
                  <input
                    type="text"
                    placeholder="Doe"
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-[#D4AF37] focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {t.contact.emailAddress}
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-[#D4AF37] focus:outline-none transition-colors"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {t.contact.phoneNumber}
                </label>
                <input
                  type="tel"
                  placeholder="+1 (234) 567-890"
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-[#D4AF37] focus:outline-none transition-colors"
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {t.contact.propertyInterest}
                </label>
                <select className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-[#D4AF37] focus:outline-none transition-colors appearance-none cursor-pointer">
                  <option>{t.contact.selectType}</option>
                  <option>{t.hero.villa}</option>
                  <option>{t.hero.penthouse}</option>
                  <option>{t.hero.mansion}</option>
                  <option>{t.hero.estate}</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-semibold text-foreground mb-2">
                  {t.contact.message}
                </label>
                <textarea
                  rows={4}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={formStatus !== "idle"}
                className="w-full gold-gradient text-foreground py-4 rounded-lg font-semibold hover:opacity-90 transition-all disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {formStatus === "idle" && (
                  <>
                    {t.contact.send}
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
                {formStatus === "sending" && (
                  <>
                    <Wind className="w-5 h-5 animate-spin" />
                    {t.contact.sending}
                  </>
                )}
                {formStatus === "sent" && (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    {t.contact.sent}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// Google Map Section
function MapSection({ language: _language }: { language: Language }) {
  const { ref, isInView } = useInView();

  return (
    <section className={`${isInView ? "animate-fade-in" : "opacity-0"}`} ref={ref}>
      <div className="h-[400px] sm:h-[500px] w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26430.393553120906!2d-118.43209796322542!3d34.09378007974974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c379fd081ed1!2sBeverly%20Hills%2C%20CA%2C%20USA!5e0!3m2!1sen!2s!4v1635959481000!5m2!1sen!2s"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Office Location"
        />
      </div>
    </section>
  );
}

// Footer Component
function Footer({ language }: { language: Language }) {
  const t = translations[language];
  const currentYear = new Date().getFullYear();

  const companyHrefs = ["#about", "#", "#", "#"];
  const propertiesHrefs = ["#properties", "#", "#", "#"];
  const servicesHrefs = ["#services", "#", "#", "#"];
  const legalHrefs = ["#", "#", "#"];
  const footerLinks = {
    company: t.footer.companyLinks.map((l, i) => ({ label: l.label, href: companyHrefs[i] })),
    properties: t.footer.propertiesLinks.map((l, i) => ({ label: l.label, href: propertiesHrefs[i] })),
    services: t.footer.servicesLinks.map((l, i) => ({ label: l.label, href: servicesHrefs[i] })),
    legal: t.footer.legalLinks.map((l, i) => ({ label: l.label, href: legalHrefs[i] })),
  };

  return (
    <footer className="bg-luxury-black text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 gold-gradient rounded-lg flex items-center justify-center">
                <Castle className="w-6 h-6 text-foreground" />
              </div>
              <span className="text-xl font-bold">
                Prestige<span className="gold-gradient-text">Estates</span>
              </span>
            </a>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              {t.footer.tagline}
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:gold-gradient hover:scale-110 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-bold mb-4">{t.footer.company}</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-[#D4AF37] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Properties Links */}
          <div>
            <h4 className="font-bold mb-4">{t.footer.properties}</h4>
            <ul className="space-y-3">
              {footerLinks.properties.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-[#D4AF37] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-bold mb-4">{t.footer.services}</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-[#D4AF37] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <h4 className="font-bold mb-4">{t.footer.newsletter}</h4>
            <p className="text-white/60 text-sm mb-4">
              {t.footer.newsletterCopy}
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder={t.footer.emailPh}
                className="flex-1 px-4 py-2.5 rounded-lg bg-white/10 border border-white/10 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
              <button className="gold-gradient px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity">
                <ArrowRight className="w-5 h-5 text-foreground" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm text-center md:text-left">
            &copy; {currentYear} Prestige Estates. {t.footer.rights}
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white/40 text-sm hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main Page Component
export default function HomePage() {
  const [selectedProperty, setSelectedProperty] = useState<typeof properties[0] | null>(null);
  const [isListingsOpen, setIsListingsOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    location: "",
    type: "All Types",
    price: "Any Price"
  });
  
  const handleSearch = (filters: SearchFilters) => {
    setSearchFilters(filters);
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openListings = () => {
    setIsListingsOpen(true);
  };
  
  return (
  <main className="overflow-x-hidden">
  <Navbar 
    onOpenListings={openListings} 
    language={language}
    onLanguageChange={setLanguage}
  />
  <Hero onSearch={handleSearch} onOpenListings={openListings} language={language} />
  <FeaturedProperties 
    onSelectProperty={setSelectedProperty} 
    searchFilters={searchFilters}
    onClearFilters={() => setSearchFilters({ location: "", type: "All Types", price: "Any Price" })}
    language={language}
  />
  <About language={language} />
  <Services language={language} />
  <PropertyCategories onOpenListings={openListings} language={language} />
  <WhyChooseUs language={language} />
  <Testimonials language={language} />
  <Gallery language={language} />
  <CTABanner onScrollToContact={scrollToContact} onOpenListings={openListings} language={language} />
  <ContactSection language={language} />
  <MapSection language={language} />
  <Footer language={language} />
  
  {/* Property Modal */}
  <PropertyModal
  property={selectedProperty}
  isOpen={!!selectedProperty}
  onClose={() => setSelectedProperty(null)}
  language={language}
  />

  {/* Exclusive Listings Overlay - the dedicated listings "page" */}
  <ExclusiveListingsModal
    isOpen={isListingsOpen}
    onClose={() => setIsListingsOpen(false)}
    language={language}
  />
  </main>
  );
}
