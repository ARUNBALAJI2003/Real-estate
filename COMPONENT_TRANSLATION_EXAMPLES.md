// Example Component Updates for Translation Implementation
// Copy these patterns to update each component in page.tsx

import { translations, Language } from "@/lib/translations";

// ============================================================================
// 1. HERO SECTION - Example Update
// ============================================================================

export function HeroComponentExample({ 
  onSearch, 
  onOpenListings,
  language 
}: { 
  onSearch: (filters: SearchFilters) => void; 
  onOpenListings: () => void;
  language: Language;
}) {
  const t = translations[language];
  const [searchLocation, setSearchLocation] = useState("");
  const [searchType, setSearchType] = useState(t.hero.allTypes);
  const [searchPrice, setSearchPrice] = useState(t.hero.anyPrice);

  const handleSearch = () => {
    onSearch({ location: searchLocation, type: searchType, price: searchPrice });
  };

  return (
    <section id="home" className="min-h-screen relative overflow-hidden pt-20">
      {/* ... background image code ... */}
      
      <div className="relative z-10 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          {t.hero.title}
        </h1>
        <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
          {t.hero.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="text-sm font-semibold text-foreground">
            {t.hero.searchByLocation}
          </label>
          <input
            type="text"
            placeholder={t.hero.searchByLocation}
            value={searchLocation}
            onChange={(e) => setSearchLocation(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5..."
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-foreground">
            {t.hero.propertyType}
          </label>
          <select
            value={searchType}
            onChange={(e) => setSearchType(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5..."
          >
            <option>{t.hero.allTypes}</option>
            <option>{t.hero.villa}</option>
            <option>{t.hero.apartment}</option>
            <option>{t.hero.penthouse}</option>
            <option>{t.hero.mansion}</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-semibold text-foreground">
            {t.hero.priceRange}
          </label>
          <select
            value={searchPrice}
            onChange={(e) => setSearchPrice(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/5..."
          >
            <option>{t.hero.anyPrice}</option>
            <option>{t.hero.luxury5M}</option>
            <option>{t.hero.luxury10M}</option>
            <option>{t.hero.luxury25MPlus}</option>
          </select>
        </div>
      </div>

      <button
        onClick={handleSearch}
        className="gold-gradient text-foreground px-8 py-3 rounded-lg font-semibold..."
      >
        {t.hero.searchNow}
      </button>
    </section>
  );
}

// ============================================================================
// 2. FEATURED PROPERTIES SECTION - Example Update
// ============================================================================

export function FeaturedPropertiesExample({ 
  onSelectProperty, 
  searchFilters,
  onClearFilters,
  language
}: {
  onSelectProperty: (property: any) => void;
  searchFilters: SearchFilters;
  onClearFilters: () => void;
  language: Language;
}) {
  const t = translations[language];
  const filteredProperties = properties.filter(property => {
    // Filter logic...
  });

  return (
    <section id="properties" className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4">
          {t.properties.featured}
        </h2>

        <div className="flex justify-between mb-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{t.properties.filters}</h3>
            {/* Filter UI */}
          </div>
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="px-4 py-2 border border-gold rounded-lg"
            >
              {t.properties.clearFilters}
            </button>
          )}
        </div>

        <p className="mb-8">{t.properties.properties}: {filteredProperties.length}</p>

        {filteredProperties.length === 0 ? (
          <p className="text-center text-gray-400">
            {t.properties.noProperties}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={() => onSelectProperty(property)}
                language={language}
              />
            ))}
          </div>
        )}

        <button className="w-full mt-12 gold-gradient text-foreground py-3 rounded-lg font-semibold">
          {t.properties.browseAll}
        </button>
      </div>
    </section>
  );
}

// ============================================================================
// 3. PROPERTY CARD - Example Update
// ============================================================================

export function PropertyCardExample({ 
  property,
  onViewDetails,
  language
}: {
  property: any;
  onViewDetails: () => void;
  language: Language;
}) {
  const t = translations[language];

  return (
    <div className="glass rounded-2xl overflow-hidden group hover:shadow-2xl transition-all">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={property.image}
          alt={property.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{property.name}</h3>
        <p className="text-sm text-gray-400 mb-4">{property.location}</p>

        <div className="flex gap-4 mb-4 text-sm">
          <div className="flex items-center gap-1">
            <Bed className="w-4 h-4" />
            <span>{property.beds} {t.properties.beds}</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="w-4 h-4" />
            <span>{property.baths} {t.properties.baths}</span>
          </div>
          <div className="flex items-center gap-1">
            <Square className="w-4 h-4" />
            <span>{property.sqft} {t.properties.sqft}</span>
          </div>
        </div>

        <p className="text-2xl font-bold gold-gradient-text mb-4">
          ${property.price.toLocaleString()}
        </p>

        <button
          onClick={onViewDetails}
          className="w-full gold-gradient text-foreground py-2 rounded-lg font-semibold hover:opacity-90 transition"
        >
          {t.properties.viewDetails}
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 4. PROPERTY MODAL - Example Update
// ============================================================================

export function PropertyModalExample({ 
  property,
  isOpen,
  onClose,
  language
}: {
  property: any;
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}) {
  const t = translations[language];

  if (!isOpen || !property) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="glass rounded-2xl max-w-2xl w-full max-h-96 overflow-y-auto">
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-start">
            <h2 className="text-3xl font-bold">{t.propertyModal.details}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-sm text-gray-400">
                {t.propertyModal.beds}
              </h3>
              <p className="text-xl font-bold">{property.beds}</p>
            </div>
            <div>
              <h3 className="font-semibold text-sm text-gray-400">
                {t.propertyModal.baths}
              </h3>
              <p className="text-xl font-bold">{property.baths}</p>
            </div>
            <div>
              <h3 className="font-semibold text-sm text-gray-400">
                {t.propertyModal.area}
              </h3>
              <p className="text-xl font-bold">{property.sqft} {t.properties.sqft}</p>
            </div>
            <div>
              <h3 className="font-semibold text-sm text-gray-400">
                {t.propertyModal.price}
              </h3>
              <p className="text-xl font-bold">${property.price.toLocaleString()}</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">{t.propertyModal.description}</h3>
            <p className="text-gray-300">{property.description}</p>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gold rounded-lg text-gold font-semibold hover:bg-gold/10 transition"
            >
              {t.propertyModal.close}
            </button>
            <button className="flex-1 gold-gradient text-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
              {t.propertyModal.schedule}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. ABOUT SECTION - Example Update
// ============================================================================

export function AboutExample({ language }: { language: Language }) {
  const t = translations[language];
  const { ref, isInView } = useInView();

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-black">
      <div className="max-w-5xl mx-auto px-4" ref={ref}>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">{t.about.title}</h2>
          <p className="text-xl text-gray-400">{t.about.subtitle}</p>
        </div>

        <p className="text-lg text-gray-300 mb-12">{t.about.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className={`transition-all duration-1000 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h3 className="text-2xl font-bold gold-gradient-text mb-4">
              {t.about.ourStory}
            </h3>
            <p className="text-gray-300">{t.about.storyText}</p>
          </div>

          <div className={`transition-all duration-1000 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <h3 className="text-2xl font-bold gold-gradient-text mb-4">
              {t.about.ourMission}
            </h3>
            <p className="text-gray-300">{t.about.missionText}</p>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-2xl font-bold gold-gradient-text mb-4">
            {t.about.ourValues}
          </h3>
          <p className="text-gray-300">{t.about.valuesText}</p>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 6. SERVICES SECTION - Example Update
// ============================================================================

export function ServicesExample({ language }: { language: Language }) {
  const t = translations[language];

  const services = [
    { icon: Castle, title: t.services.luxury.title, desc: t.services.luxury.description },
    { icon: Home, title: t.services.management.title, desc: t.services.management.description },
    { icon: TrendingUp, title: t.services.investment.title, desc: t.services.investment.description },
    { icon: Compass, title: t.services.consulting.title, desc: t.services.consulting.description },
  ];

  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4">{t.services.title}</h2>
        <p className="text-center text-gray-400 mb-12">{t.services.subtitle}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <div key={i} className="glass p-6 rounded-xl hover:border-gold/50 transition">
              <service.icon className="w-8 h-8 gold-gradient-text mb-4" />
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-gray-400 text-sm">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 7. CONTACT SECTION - Example Update
// ============================================================================

export function ContactSectionExample({ language }: { language: Language }) {
  const t = translations[language];
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Submit logic...
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4">{t.contact.title}</h2>
        <p className="text-center text-gray-400 mb-12">{t.contact.subtitle}</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              placeholder={t.contact.name}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10..."
              required
            />
            <input
              type="email"
              placeholder={t.contact.email}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10..."
              required
            />
            <input
              type="tel"
              placeholder={t.contact.phone}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10..."
            />
            <textarea
              placeholder={t.contact.message}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10..."
              rows={4}
              required
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full gold-gradient text-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
              {isSubmitting ? t.contact.sending : t.contact.send}
            </button>
          </form>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold gold-gradient-text mb-4">
                {t.contact.contactInfo}
              </h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">{t.contact.location}</p>
                    <p className="text-gray-400">123 Luxury Avenue, City, Country</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-gray-400">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Mail className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-gray-400">contact@prestigeestates.com</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">{t.contact.hours}</p>
                    <p className="text-gray-400">{t.contact.workingDays}</p>
                    <p className="text-gray-400">{t.contact.weekend}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 8. FOOTER - Example Update
// ============================================================================

export function FooterExample({ language }: { language: Language }) {
  const t = translations[language];

  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold gold-gradient-text mb-4">{t.footer.company}</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#about" className="hover:text-gold transition">{t.footer.about}</a></li>
              <li><a href="#contact" className="hover:text-gold transition">{t.footer.contact}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold gold-gradient-text mb-4">{t.footer.resources}</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-gold transition">{t.footer.guides}</a></li>
              <li><a href="#" className="hover:text-gold transition">{t.footer.faq}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold gold-gradient-text mb-4">{t.footer.legal}</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-gold transition">{t.footer.privacy}</a></li>
              <li><a href="#" className="hover:text-gold transition">{t.footer.terms}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold gold-gradient-text mb-4">{t.footer.followUs}</h3>
            <div className="flex gap-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-gold cursor-pointer transition" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-gold cursor-pointer transition" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-gold cursor-pointer transition" />
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-gold cursor-pointer transition" />
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-400">
          <p>© 2024 Prestige Estates. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// SUMMARY OF CHANGES FOR EACH COMPONENT
// ============================================================================

/*
Quick checklist for updating each component:

✅ 1. Add `language: Language` to function props
✅ 2. Add destructuring: `language` in the props object
✅ 3. Create translation ref: `const t = translations[language];`
✅ 4. Replace all hardcoded English text with `t.sectionName.translationKey`
✅ 5. Update any arrays that have hardcoded labels:
     - searchType dropdown options
     - filter options
     - service names, etc.
✅ 6. Ensure all user-facing text is translated
✅ 7. Pass `language` prop down to child components if needed

Components to update in order:
1. Hero
2. PropertyModal
3. ExclusiveListingsModal
4. PropertyCard
5. FeaturedProperties
6. About
7. ServiceModal
8. Services
9. PropertyCategories
10. CategoryModal
11. WhyChooseUs
12. Testimonials
13. Gallery
14. CTABanner
15. ContactSection
16. MapSection
17. Footer
*/
