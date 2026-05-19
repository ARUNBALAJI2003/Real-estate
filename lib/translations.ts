export type Language = 'en' | 'fr';

export const translations = {
  en: {
    navbar: {
      home: "Home",
      properties: "Properties",
      about: "About",
      services: "Services",
      testimonials: "Testimonials",
      contact: "Contact",
      exclusiveListings: "Exclusive Listings",
      getStarted: "Get Started",
      selectLanguage: "Select Language",
      language: "Language"
    },
    hero: {
      eyebrow: "Premium Luxury Real Estate",
      titleA: "Discover Your",
      titleGold: "Dream",
      titleB: "Home",
      subtitle: "Experience unparalleled luxury living with our exclusive collection of prestigious properties in the world's most coveted locations.",
      location: "Location",
      locationPlaceholder: "City or Area",
      propertyType: "Property Type",
      priceRange: "Price Range",
      search: "Search",
      exclusiveListings: "Exclusive Listings",
      browseProperties: "Browse Properties",
      scroll: "Scroll",
      allTypes: "All Types",
      villa: "Villa",
      house: "House",
      apartment: "Apartment",
      penthouse: "Penthouse",
      mansion: "Mansion",
      estate: "Estate",
      anyPrice: "Any Price",
      price1: "$1M - $10M",
      price10: "$10M - $20M",
      price20: "$20M+",
      stat1: "Properties Sold",
      stat2: "Total Value",
      stat3: "Years Experience",
      stat4: "Client Satisfaction"
    },
    properties: {
      eyebrow: "Exclusive Listings",
      titleA: "Featured",
      titleGold: "Properties",
      subtitle: "Explore our handpicked selection of the most prestigious properties available in the market today.",
      showingFor: "Showing results for:",
      clearAll: "Clear All",
      noneTitle: "No Properties Found",
      noneSubtitle: "We couldn't find properties matching your criteria. Try adjusting your search.",
      viewAll: "View All Properties",
      viewDetails: "View Details",
      beds: "Beds",
      baths: "Baths"
    },
    propertyModal: {
      bedrooms: "Bedrooms",
      bathrooms: "Bathrooms",
      livingArea: "Living Area",
      parking: "Parking",
      description: "Description",
      amenities: "Amenities",
      builtIn: "Built in",
      scheduleViewing: "Schedule Viewing",
      callAgent: "Call Agent"
    },
    listingsModal: {
      title: "Exclusive",
      titleGold: "Listings",
      available: "properties available",
      filters: "Filters:",
      viewAllBtn: "View All",
      eyebrow: "Curated Collection",
      heroTitleA: "Our Most",
      heroTitleGold: "Exclusive",
      heroTitleB: "Listings",
      heroSubtitle: "Browse villas, houses, apartments, penthouses, and grand estates — each handpicked for its exceptional design, location, and craftsmanship.",
      anyPrice: "Any Price",
      under5: "Under $5M",
      under10: "Under $10M",
      p10to20: "$10M - $20M",
      p20plus: "$20M+",
      featuredFirst: "Featured First",
      priceHigh: "Price: High to Low",
      priceLow: "Price: Low to High",
      largest: "Largest First",
      villas: "Villas",
      houses: "Houses",
      apartments: "Apartments",
      penthouses: "Penthouses",
      mansions: "Mansions",
      estates: "Estates",
      allTypes: "All Types"
    },
    about: {
      eyebrow: "About Us",
      titleA: "Redefining",
      titleGold: "Luxury",
      titleB: "Real Estate",
      p1: "At Prestige Estates, we believe that finding your dream home should be an extraordinary experience. Since 2009, we have been connecting discerning clients with the world's most exceptional properties.",
      p2: "Our team of elite real estate professionals brings unparalleled expertise, discretion, and personalized service to every transaction. We don't just sell properties—we curate lifestyles.",
      feature1: "Exclusive Property Access",
      feature2: "Personalized Consultations",
      feature3: "Global Market Expertise",
      feature4: "Confidential Transactions",
      cta: "Learn More About Us",
      yearsBadge: "Years of Excellence"
    },
    services: {
      eyebrow: "What We Offer",
      titleA: "Our",
      titleGold: "Services",
      subtitle: "Comprehensive real estate services designed to meet the unique needs of our distinguished clientele.",
      learnMore: "Learn More",
      included: "What's Included",
      getStarted: "Get Started",
      callUs: "Call Us",
      items: [
        {
          title: "Property Sales",
          description: "Expert guidance through the entire selling process, from valuation to closing.",
          fullDescription: "Our property sales service provides comprehensive support from initial consultation to final closing. We handle professional photography, virtual tours, strategic marketing campaigns, and targeted exposure to qualified buyers. Our team negotiates the best terms and manages all paperwork, ensuring a seamless transaction.",
          features: [
            "Professional Photography & Staging",
            "Global Marketing Campaign",
            "Price Strategy & Negotiation",
            "Transaction Management",
            "Legal Documentation Support"
          ]
        },
        {
          title: "Property Search",
          description: "Personalized property search services tailored to your unique preferences.",
          fullDescription: "Our dedicated search team works exclusively on your behalf to find properties that match your exact criteria. We provide access to off-market listings, preview properties before they hit the market, and arrange private viewings at your convenience.",
          features: [
            "Off-Market Access",
            "Personalized Property Matching",
            "Private Viewings",
            "Market Analysis Reports",
            "Due Diligence Support"
          ]
        },
        {
          title: "Investment Advisory",
          description: "Strategic investment advice to maximize your real estate portfolio returns.",
          fullDescription: "Our investment advisory team provides data-driven insights and strategic recommendations to help you build and optimize your real estate portfolio. We analyze market trends, identify high-growth opportunities, and structure deals for maximum returns.",
          features: [
            "Portfolio Analysis",
            "Market Trend Reports",
            "ROI Projections",
            "Tax Optimization Strategies",
            "Exit Strategy Planning"
          ]
        },
        {
          title: "Relocation Services",
          description: "Comprehensive relocation support for seamless transitions to new homes.",
          fullDescription: "Moving to a new city or country? Our relocation specialists handle every detail of your move. From neighborhood orientation to school enrollment and utility setup, we ensure your transition is smooth and stress-free.",
          features: [
            "City Orientation Tours",
            "School & Healthcare Research",
            "Utility & Service Setup",
            "Moving Coordination",
            "Cultural Integration Support"
          ]
        },
        {
          title: "Property Management",
          description: "Full-service property management for your luxury real estate investments.",
          fullDescription: "Protect and grow your investment with our premium property management services. We handle tenant screening, rent collection, maintenance coordination, and regular inspections to keep your property in pristine condition.",
          features: [
            "Tenant Screening & Placement",
            "Rent Collection",
            "24/7 Maintenance Support",
            "Financial Reporting",
            "Property Inspections"
          ]
        },
        {
          title: "Interior Design",
          description: "Connect with world-class designers to transform your new property.",
          fullDescription: "Partner with renowned interior designers to create spaces that reflect your personal style. From initial concept to final installation, our design team brings your vision to life with bespoke furnishings and custom finishes.",
          features: [
            "Design Consultation",
            "3D Visualization",
            "Custom Furniture Sourcing",
            "Art & Accessory Curation",
            "Project Management"
          ]
        }
      ]
    },
    categoriesSection: {
      eyebrow: "Browse By Category",
      titleA: "Property",
      titleGold: "Categories",
      subtitle: "Find your perfect property type from our diverse portfolio of luxury real estate.",
      learnMore: "Learn More",
      propertiesSuffix: "+ Properties",
      avgSize: "Avg Size",
      land: "Land",
      bedroomsLabel: "Bedrooms",
      signatureFeatures: "Signature Features",
      popularLocations: "Popular Locations",
      browse: "Browse",
      contactAgent: "Contact an Agent",
      items: [
        {
          name: "Mansions",
          description: "Grand estates with expansive grounds and architectural excellence",
          tagline: "Grand Living, Reimagined",
          detailedDescription: "Our mansion collection represents the pinnacle of residential architecture — sprawling estates where every detail has been considered, every material hand-selected, and every space designed for both grandeur and warmth. From Tuscan-inspired villas to contemporary masterworks, these are homes meant to be lived in, entertained in, and passed down.",
          features: [
            "10,000+ sqft of living space",
            "Private gated grounds (2-10 acres)",
            "Guest houses & staff quarters",
            "Multiple entertaining venues",
            "Designer chef's kitchens",
            "Cinema, gym, wine cellar"
          ]
        },
        {
          name: "Penthouses",
          description: "Sky-high luxury with panoramic views and exclusive amenities",
          tagline: "Above It All",
          detailedDescription: "Penthouses redefine urban living — perched at the top of the city's most coveted addresses, with 360-degree views, private elevator access, and amenities that rival five-star resorts. Whether overlooking Central Park or Elliott Bay, every penthouse in our collection offers an unmatched lifestyle in the sky.",
          features: [
            "Private elevator entrances",
            "Wrap-around terraces",
            "Floor-to-ceiling windows",
            "Concierge & valet service",
            "Building amenity access",
            "Smart-home automation"
          ]
        },
        {
          name: "Villas",
          description: "Private retreats featuring modern design and outdoor living",
          tagline: "Indoor-Outdoor Sanctuary",
          detailedDescription: "Our villa collection blurs the line between architecture and landscape. Walls of glass open to lush gardens, infinity pools, and outdoor kitchens. Whether oceanfront in Malibu, hillside in Scottsdale, or lakefront in Tahoe, each villa is designed around the way you actually want to live.",
          features: [
            "Resort-style pools & spas",
            "Outdoor kitchens & lounges",
            "Smart-home integration",
            "Solar & sustainable features",
            "Open-plan living areas",
            "Multi-car garages"
          ]
        },
        {
          name: "Estates",
          description: "Country properties with acreage and privacy for refined living",
          tagline: "Privacy & Provenance",
          detailedDescription: "Estates are for those who value land, legacy, and absolute privacy. These rural and exurban properties offer working vineyards, equestrian facilities, ski-in/ski-out access, or simply hundreds of acres of pure quiet. Each is a self-contained world — a place to retreat, gather family, and put down deep roots.",
          features: [
            "5-200+ acre parcels",
            "Equestrian or vineyard ready",
            "Guest houses & caretaker quarters",
            "Ski, lake, or water access",
            "Stables, courts, and trails",
            "Year-round usability"
          ]
        }
      ]
    },
    why: {
      eyebrow: "Why Choose Us",
      titleA: "The",
      titleGold: "Prestige",
      titleB: "Difference",
      subtitle: "We go beyond traditional real estate services to deliver an unmatched experience that reflects the exceptional nature of our properties and clients.",
      items: [
        {
          title: "Award Winning",
          description: "Recognized as the top luxury real estate agency for 5 consecutive years."
        },
        {
          title: "Trusted & Secure",
          description: "Complete confidentiality and security in every transaction we handle."
        },
        {
          title: "Expert Team",
          description: "Industry veterans with decades of combined luxury real estate experience."
        },
        {
          title: "24/7 Support",
          description: "Round-the-clock dedicated support for all your real estate needs."
        }
      ]
    },
    testimonials: {
      eyebrow: "Client Stories",
      titleA: "What Our",
      titleGold: "Clients",
      titleB: "Say",
      subtitle: "Discover why discerning clients choose Prestige Estates for their luxury real estate needs.",
      items: [
        {
          name: "Alexandra Sterling",
          role: "CEO, Sterling Enterprises",
          content: "Prestige Estates exceeded all expectations. Their attention to detail and understanding of luxury living is unparalleled. They found us the perfect estate in record time."
        },
        {
          name: "Marcus Chen",
          role: "Tech Entrepreneur",
          content: "Working with this team was a remarkable experience. Their market knowledge and discretion made the entire process seamless. Highly recommended for anyone seeking the extraordinary."
        },
        {
          name: "Isabella Romano",
          role: "Fashion Designer",
          content: "From the first consultation to closing, the service was impeccable. They truly understand the meaning of luxury and delivered a home that reflects our lifestyle perfectly."
        }
      ]
    },
    gallery: {
      eyebrow: "Visual Tour",
      titleA: "Property",
      titleGold: "Gallery",
      subtitle: "Immerse yourself in the exquisite details of our luxury properties.",
      viewFull: "View Full"
    },
    cta: {
      eyebrow: "Ready to Find Your Dream Home?",
      titleA: "Let's Make It",
      titleGold: "Happen",
      subtitle: "Schedule a private consultation with our luxury real estate experts and begin your journey to extraordinary living.",
      schedule: "Schedule Consultation",
      viewListings: "View Exclusive Listings"
    },
    contact: {
      eyebrow: "Get In Touch",
      titleA: "Contact",
      titleGold: "Us",
      subtitle: "Ready to explore the world of luxury real estate? Our team is here to assist you every step of the way.",
      office: "Our Office",
      officeAddress: "123 Luxury Lane, Beverly Hills",
      officeAddress2: "California 90210, USA",
      phone: "Phone",
      email: "Email",
      firstName: "First Name",
      lastName: "Last Name",
      emailAddress: "Email Address",
      phoneNumber: "Phone Number",
      propertyInterest: "Property Interest",
      selectType: "Select property type",
      message: "Message",
      messagePlaceholder: "Tell us about your dream property...",
      send: "Send Message",
      sending: "Sending...",
      sent: "Message Sent!"
    },
    footer: {
      tagline: "Your trusted partner in luxury real estate. Discover extraordinary properties and exceptional living experiences.",
      company: "Company",
      properties: "Properties",
      services: "Services",
      newsletter: "Newsletter",
      newsletterCopy: "Subscribe to receive updates on new listings and market insights.",
      emailPh: "Your email",
      rights: "All rights reserved.",
      companyLinks: [
        {
          label: "About Us"
        },
        {
          label: "Our Team"
        },
        {
          label: "Careers"
        },
        {
          label: "Press"
        }
      ],
      propertiesLinks: [
        {
          label: "Featured"
        },
        {
          label: "New Listings"
        },
        {
          label: "Mansions"
        },
        {
          label: "Penthouses"
        }
      ],
      servicesLinks: [
        {
          label: "Property Sales"
        },
        {
          label: "Investment Advisory"
        },
        {
          label: "Property Management"
        },
        {
          label: "Relocation"
        }
      ],
      legalLinks: [
        {
          label: "Privacy Policy"
        },
        {
          label: "Terms of Service"
        },
        {
          label: "Cookie Policy"
        }
      ]
    }
  },
  fr: {
    navbar: {
      home: "Accueil",
      properties: "Propriétés",
      about: "À propos",
      services: "Services",
      testimonials: "Témoignages",
      contact: "Contact",
      exclusiveListings: "Annonces Exclusives",
      getStarted: "Commencer",
      selectLanguage: "Choisir la langue",
      language: "Langue"
    },
    hero: {
      eyebrow: "Immobilier de Luxe Premium",
      titleA: "Découvrez votre",
      titleGold: "Maison",
      titleB: "de Rêve",
      subtitle: "Vivez un luxe sans pareil grâce à notre collection exclusive de propriétés prestigieuses dans les destinations les plus convoitées au monde.",
      location: "Localisation",
      locationPlaceholder: "Ville ou Quartier",
      propertyType: "Type de Propriété",
      priceRange: "Gamme de Prix",
      search: "Rechercher",
      exclusiveListings: "Annonces Exclusives",
      browseProperties: "Parcourir les Propriétés",
      scroll: "Défiler",
      allTypes: "Tous les Types",
      villa: "Villa",
      house: "Maison",
      apartment: "Appartement",
      penthouse: "Penthouse",
      mansion: "Manoir",
      estate: "Domaine",
      anyPrice: "N'importe Quel Prix",
      price1: "1M$ - 10M$",
      price10: "10M$ - 20M$",
      price20: "20M$+",
      stat1: "Propriétés Vendues",
      stat2: "Valeur Totale",
      stat3: "Ans d'Expérience",
      stat4: "Satisfaction Client"
    },
    properties: {
      eyebrow: "Annonces Exclusives",
      titleA: "Propriétés",
      titleGold: "Vedettes",
      subtitle: "Découvrez notre sélection des propriétés les plus prestigieuses disponibles aujourd'hui sur le marché.",
      showingFor: "Résultats pour :",
      clearAll: "Tout Effacer",
      noneTitle: "Aucune Propriété Trouvée",
      noneSubtitle: "Aucune propriété ne correspond à vos critères. Essayez d'ajuster votre recherche.",
      viewAll: "Voir Toutes les Propriétés",
      viewDetails: "Voir les Détails",
      beds: "Chambres",
      baths: "Salles de Bain"
    },
    propertyModal: {
      bedrooms: "Chambres",
      bathrooms: "Salles de Bain",
      livingArea: "Surface Habitable",
      parking: "Parking",
      description: "Description",
      amenities: "Commodités",
      builtIn: "Construit en",
      scheduleViewing: "Planifier une Visite",
      callAgent: "Appeler l'Agent"
    },
    listingsModal: {
      title: "Annonces",
      titleGold: "Exclusives",
      available: "propriétés disponibles",
      filters: "Filtres :",
      viewAllBtn: "Tout Voir",
      eyebrow: "Collection Sélectionnée",
      heroTitleA: "Nos Annonces les Plus",
      heroTitleGold: "Exclusives",
      heroTitleB: "",
      heroSubtitle: "Parcourez villas, maisons, appartements, penthouses et grands domaines — chacun choisi avec soin pour son design, son emplacement et son savoir-faire exceptionnels.",
      anyPrice: "N'importe Quel Prix",
      under5: "Moins de 5M$",
      under10: "Moins de 10M$",
      p10to20: "10M$ - 20M$",
      p20plus: "20M$+",
      featuredFirst: "En Vedette d'Abord",
      priceHigh: "Prix : Décroissant",
      priceLow: "Prix : Croissant",
      largest: "Plus Grands d'Abord",
      villas: "Villas",
      houses: "Maisons",
      apartments: "Appartements",
      penthouses: "Penthouses",
      mansions: "Manoirs",
      estates: "Domaines",
      allTypes: "Tous les Types"
    },
    about: {
      eyebrow: "À Propos",
      titleA: "Redéfinir",
      titleGold: "l'Immobilier",
      titleB: "de Luxe",
      p1: "Chez Prestige Estates, nous croyons que trouver la maison de vos rêves doit être une expérience extraordinaire. Depuis 2009, nous mettons en relation des clients exigeants avec les propriétés les plus exceptionnelles au monde.",
      p2: "Notre équipe de professionnels d'élite apporte une expertise, une discrétion et un service personnalisé sans pareil à chaque transaction. Nous ne vendons pas seulement des propriétés — nous façonnons des modes de vie.",
      feature1: "Accès à des Propriétés Exclusives",
      feature2: "Consultations Personnalisées",
      feature3: "Expertise du Marché Mondial",
      feature4: "Transactions Confidentielles",
      cta: "En Savoir Plus Sur Nous",
      yearsBadge: "Années d'Excellence"
    },
    services: {
      eyebrow: "Notre Offre",
      titleA: "Nos",
      titleGold: "Services",
      subtitle: "Des services immobiliers complets conçus pour répondre aux besoins uniques de notre clientèle distinguée.",
      learnMore: "En Savoir Plus",
      included: "Ce Qui Est Inclus",
      getStarted: "Commencer",
      callUs: "Nous Appeler",
      items: [
        {
          title: "Vente Immobilière",
          description: "Accompagnement expert tout au long du processus de vente, de l'évaluation à la signature.",
          fullDescription: "Notre service de vente offre un accompagnement complet, de la consultation initiale à la clôture. Nous prenons en charge la photographie professionnelle, les visites virtuelles, les campagnes marketing stratégiques et l'exposition ciblée auprès d'acheteurs qualifiés. Notre équipe négocie les meilleures conditions et gère toute la documentation pour une transaction fluide.",
          features: [
            "Photographie & Mise en Scène Pro",
            "Campagne Marketing Mondiale",
            "Stratégie de Prix & Négociation",
            "Gestion de la Transaction",
            "Soutien à la Documentation Légale"
          ]
        },
        {
          title: "Recherche de Propriétés",
          description: "Recherche personnalisée adaptée à vos préférences uniques.",
          fullDescription: "Notre équipe de recherche dédiée travaille exclusivement pour vous afin de trouver des propriétés correspondant exactement à vos critères. Nous donnons accès à des biens hors marché, vous présentons les propriétés en avant-première et organisons des visites privées à votre convenance.",
          features: [
            "Accès Hors Marché",
            "Sélection Personnalisée",
            "Visites Privées",
            "Rapports d'Analyse de Marché",
            "Soutien à la Diligence Raisonnable"
          ]
        },
        {
          title: "Conseil en Investissement",
          description: "Conseils stratégiques pour maximiser le rendement de votre portefeuille immobilier.",
          fullDescription: "Notre équipe de conseil en investissement fournit des analyses fondées sur les données et des recommandations stratégiques pour bâtir et optimiser votre portefeuille immobilier. Nous analysons les tendances du marché, identifions les opportunités à fort potentiel et structurons les transactions pour un rendement maximal.",
          features: [
            "Analyse de Portefeuille",
            "Rapports de Tendances",
            "Projections de Rendement",
            "Stratégies d'Optimisation Fiscale",
            "Planification de Sortie"
          ]
        },
        {
          title: "Services de Relocalisation",
          description: "Accompagnement complet pour des transitions sereines vers votre nouvelle maison.",
          fullDescription: "Vous déménagez dans une nouvelle ville ou un nouveau pays ? Nos spécialistes de la relocalisation gèrent chaque détail. De la découverte du quartier à l'inscription scolaire et à la mise en service des services publics, nous garantissons une transition fluide et sans stress.",
          features: [
            "Visites de Découverte",
            "Recherche d'Écoles & Santé",
            "Mise en Service des Utilities",
            "Coordination du Déménagement",
            "Soutien à l'Intégration Culturelle"
          ]
        },
        {
          title: "Gestion Immobilière",
          description: "Gestion complète de vos investissements immobiliers de luxe.",
          fullDescription: "Protégez et faites fructifier votre investissement avec nos services de gestion premium. Nous nous occupons de la sélection des locataires, de la collecte des loyers, de la coordination de l'entretien et des inspections régulières pour maintenir votre propriété en parfait état.",
          features: [
            "Sélection & Placement de Locataires",
            "Collecte des Loyers",
            "Soutien Maintenance 24/7",
            "Rapports Financiers",
            "Inspections Immobilières"
          ]
        },
        {
          title: "Design d'Intérieur",
          description: "Collaborez avec des designers de renommée mondiale pour transformer votre nouvelle propriété.",
          fullDescription: "Associez-vous à des designers d'intérieur renommés pour créer des espaces qui reflètent votre style. Du concept initial à l'installation finale, notre équipe donne vie à votre vision avec du mobilier sur mesure et des finitions personnalisées.",
          features: [
            "Consultation Design",
            "Visualisation 3D",
            "Mobilier Sur Mesure",
            "Curation Art & Accessoires",
            "Gestion de Projet"
          ]
        }
      ]
    },
    categoriesSection: {
      eyebrow: "Parcourir par Catégorie",
      titleA: "Catégories de",
      titleGold: "Propriétés",
      subtitle: "Trouvez le type de propriété idéal dans notre portefeuille diversifié d'immobilier de luxe.",
      learnMore: "En Savoir Plus",
      propertiesSuffix: "+ Propriétés",
      avgSize: "Surface Moy.",
      land: "Terrain",
      bedroomsLabel: "Chambres",
      signatureFeatures: "Caractéristiques Signature",
      popularLocations: "Emplacements Populaires",
      browse: "Parcourir",
      contactAgent: "Contacter un Agent",
      items: [
        {
          name: "Manoirs",
          description: "Grands domaines aux jardins étendus et à l'excellence architecturale",
          tagline: "Le Grand Style Réinventé",
          detailedDescription: "Notre collection de manoirs incarne le summum de l'architecture résidentielle — des domaines vastes où chaque détail a été pensé, chaque matériau choisi à la main, et chaque espace conçu pour la grandeur comme pour la chaleur. Des villas inspirées de la Toscane aux chefs-d'œuvre contemporains, ce sont des maisons faites pour y vivre, recevoir et transmettre.",
          features: [
            "Plus de 10 000 pieds carrés habitables",
            "Domaines privés clôturés (2-10 acres)",
            "Maisons d'invités & quartiers du personnel",
            "Multiples espaces de réception",
            "Cuisines de chef signées",
            "Cinéma, salle de sport, cave à vin"
          ]
        },
        {
          name: "Penthouses",
          description: "Le luxe en hauteur avec vues panoramiques et services exclusifs",
          tagline: "Au-Dessus de Tout",
          detailedDescription: "Les penthouses redéfinissent la vie urbaine — perchés au sommet des adresses les plus convoitées, avec des vues à 360°, un accès par ascenseur privé et des prestations dignes des resorts cinq étoiles. Que l'on surplombe Central Park ou Elliott Bay, chaque penthouse de notre collection offre un mode de vie sans pareil dans le ciel.",
          features: [
            "Entrées par ascenseur privé",
            "Terrasses panoramiques",
            "Fenêtres du sol au plafond",
            "Conciergerie & voiturier",
            "Accès aux services de l'immeuble",
            "Domotique intégrée"
          ]
        },
        {
          name: "Villas",
          description: "Refuges privés au design moderne et à la vie en plein air",
          tagline: "Sanctuaire Intérieur-Extérieur",
          detailedDescription: "Notre collection de villas estompe la frontière entre architecture et paysage. Des murs de verre s'ouvrent sur des jardins luxuriants, des piscines à débordement et des cuisines extérieures. Que ce soit en bord de mer à Malibu, à flanc de colline à Scottsdale ou au bord du lac à Tahoe, chaque villa est conçue autour de la vie que vous voulez vraiment vivre.",
          features: [
            "Piscines & spas façon resort",
            "Cuisines & salons extérieurs",
            "Domotique intégrée",
            "Énergie solaire & durable",
            "Espaces de vie ouverts",
            "Garages multi-véhicules"
          ]
        },
        {
          name: "Domaines",
          description: "Propriétés rurales avec vastes terres et intimité pour un art de vivre raffiné",
          tagline: "Intimité & Héritage",
          detailedDescription: "Les domaines sont pour ceux qui valorisent la terre, l'héritage et l'intimité absolue. Ces propriétés rurales et exurbaines offrent vignobles en activité, installations équestres, accès ski-in/ski-out, ou simplement des centaines d'acres de pure tranquillité. Chacun est un monde à part — un lieu de retraite, de rassemblement familial, où poser des racines profondes.",
          features: [
            "Parcelles de 5 à plus de 200 acres",
            "Prêts pour l'équestre ou la viticulture",
            "Maisons d'invités & quartiers de gardien",
            "Accès ski, lac ou eau",
            "Écuries, courts et sentiers",
            "Utilisables toute l'année"
          ]
        }
      ]
    },
    why: {
      eyebrow: "Pourquoi Nous Choisir",
      titleA: "La",
      titleGold: "Différence",
      titleB: "Prestige",
      subtitle: "Nous allons au-delà des services immobiliers traditionnels pour offrir une expérience inégalée à la hauteur de nos propriétés et de nos clients.",
      items: [
        {
          title: "Primé",
          description: "Reconnue meilleure agence immobilière de luxe pendant 5 années consécutives."
        },
        {
          title: "Fiable & Sécurisé",
          description: "Confidentialité et sécurité totales sur chacune de nos transactions."
        },
        {
          title: "Équipe Experte",
          description: "Des vétérans du secteur cumulant des décennies d'expérience dans l'immobilier de luxe."
        },
        {
          title: "Support 24/7",
          description: "Une assistance dédiée 24h/24 pour tous vos besoins immobiliers."
        }
      ]
    },
    testimonials: {
      eyebrow: "Témoignages Clients",
      titleA: "Ce Que Disent",
      titleGold: "Nos Clients",
      titleB: "",
      subtitle: "Découvrez pourquoi des clients exigeants choisissent Prestige Estates pour leurs besoins en immobilier de luxe.",
      items: [
        {
          name: "Alexandra Sterling",
          role: "PDG, Sterling Enterprises",
          content: "Prestige Estates a dépassé toutes mes attentes. Leur souci du détail et leur compréhension du luxe sont sans pareil. Ils nous ont trouvé le domaine parfait en un temps record."
        },
        {
          name: "Marcus Chen",
          role: "Entrepreneur Tech",
          content: "Travailler avec cette équipe a été remarquable. Leur connaissance du marché et leur discrétion ont rendu tout le processus fluide. Hautement recommandé pour qui recherche l'extraordinaire."
        },
        {
          name: "Isabella Romano",
          role: "Créatrice de Mode",
          content: "De la première consultation à la clôture, le service a été impeccable. Ils comprennent vraiment le sens du luxe et ont livré une maison qui reflète parfaitement notre mode de vie."
        }
      ]
    },
    gallery: {
      eyebrow: "Visite Visuelle",
      titleA: "Galerie de",
      titleGold: "Propriétés",
      subtitle: "Plongez dans les détails raffinés de nos propriétés de luxe.",
      viewFull: "Voir en Plein Écran"
    },
    cta: {
      eyebrow: "Prêt à Trouver la Maison de Vos Rêves ?",
      titleA: "Faisons-Le",
      titleGold: "Ensemble",
      subtitle: "Planifiez une consultation privée avec nos experts en immobilier de luxe et entamez votre voyage vers un art de vivre extraordinaire.",
      schedule: "Planifier une Consultation",
      viewListings: "Voir les Annonces Exclusives"
    },
    contact: {
      eyebrow: "Nous Contacter",
      titleA: "Contactez",
      titleGold: "Nous",
      subtitle: "Prêt à explorer le monde de l'immobilier de luxe ? Notre équipe vous accompagne à chaque étape.",
      office: "Notre Bureau",
      officeAddress: "123 Luxury Lane, Beverly Hills",
      officeAddress2: "Californie 90210, USA",
      phone: "Téléphone",
      email: "E-mail",
      firstName: "Prénom",
      lastName: "Nom",
      emailAddress: "Adresse E-mail",
      phoneNumber: "Numéro de Téléphone",
      propertyInterest: "Type de Propriété Recherchée",
      selectType: "Sélectionnez un type",
      message: "Message",
      messagePlaceholder: "Parlez-nous de la propriété de vos rêves...",
      send: "Envoyer le Message",
      sending: "Envoi en cours...",
      sent: "Message Envoyé !"
    },
    footer: {
      tagline: "Votre partenaire de confiance dans l'immobilier de luxe. Découvrez des propriétés extraordinaires et des expériences de vie exceptionnelles.",
      company: "Société",
      properties: "Propriétés",
      services: "Services",
      newsletter: "Newsletter",
      newsletterCopy: "Abonnez-vous pour recevoir nos nouvelles annonces et analyses du marché.",
      emailPh: "Votre e-mail",
      rights: "Tous droits réservés.",
      companyLinks: [
        {
          label: "À Propos"
        },
        {
          label: "Notre Équipe"
        },
        {
          label: "Carrières"
        },
        {
          label: "Presse"
        }
      ],
      propertiesLinks: [
        {
          label: "En Vedette"
        },
        {
          label: "Nouvelles Annonces"
        },
        {
          label: "Manoirs"
        },
        {
          label: "Penthouses"
        }
      ],
      servicesLinks: [
        {
          label: "Vente Immobilière"
        },
        {
          label: "Conseil en Investissement"
        },
        {
          label: "Gestion Immobilière"
        },
        {
          label: "Relocalisation"
        }
      ],
      legalLinks: [
        {
          label: "Confidentialité"
        },
        {
          label: "Conditions d'Utilisation"
        },
        {
          label: "Politique de Cookies"
        }
      ]
    }
  },
} as const;

export const getTranslation = (language: Language, path: string): string => {
  const keys = path.split('.');
  let value: any = translations[language];
  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key];
    } else {
      return path;
    }
  }
  return typeof value === 'string' ? value : path;
};
