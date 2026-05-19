# Language Translation - Quick Setup Guide

## ✅ What's Already Done

1. **Translation File Created** (`/lib/translations.ts`)
   - English and French translations for all sections
   - 50+ translation keys covering entire website
   - Easy-to-extend structure for adding more languages

2. **Navbar Updated** (`/app/page.tsx` - PARTIALLY)
   - ✅ Language switcher dropdown added
   - ✅ Desktop version with globe icon and language menu
   - ✅ Mobile version with EN/FR buttons
   - ✅ Smooth transitions and visual feedback

3. **Main App Structure Ready** (`/app/page.tsx`)
   - ✅ Language state management (`const [language, setLanguage] = useState<Language>('en')`)
   - ✅ Language prop passed to all components
   - ✅ Language change handler ready

## 📋 What Still Needs To Be Done

All remaining components need the translation prop and text updates. Here's the priority order:

### Priority 1 (Most Visible)
- [ ] Hero section text
- [ ] Featured Properties section
- [ ] PropertyCard component
- [ ] PropertyModal component

### Priority 2 (Important Sections)
- [ ] About section
- [ ] Services section
- [ ] Contact section
- [ ] Footer

### Priority 3 (Nice to Have)
- [ ] Property Categories
- [ ] Why Choose Us
- [ ] Testimonials
- [ ] Gallery
- [ ] CTA Banner

## 🚀 How to Complete the Implementation

### For Each Component:

#### Step 1: Update Function Signature
```typescript
// OLD
function SectionName({ prop1, prop2 }: { prop1: type; prop2: type }) {

// NEW
function SectionName({ prop1, prop2, language }: { 
  prop1: type; 
  prop2: type;
  language: Language;
}) {
```

#### Step 2: Import Translations
```typescript
const t = translations[language];
```

#### Step 3: Replace Hardcoded Text
```typescript
// OLD
<h2>Featured Properties</h2>

// NEW
<h2>{t.properties.featured}</h2>
```

#### Step 4: Update Dropdowns/Selects with Labels
```typescript
// OLD
<option>All Types</option>
<option>Villa</option>

// NEW
<option>{t.hero.allTypes}</option>
<option>{t.hero.villa}</option>
```

#### Step 5: Pass Language to Child Components
```typescript
// OLD
<PropertyCard property={property} />

// NEW
<PropertyCard property={property} language={language} />
```

## 📝 Translation Keys Reference

### How to find the right key
Translation keys follow this pattern: `section.item`

Examples:
- `t.navbar.home` → "Home" / "Accueil"
- `t.hero.title` → "Discover Your Dream Luxury Home" / etc.
- `t.properties.featured` → "Featured Properties" / etc.
- `t.about.title` → "About Prestige Estates" / etc.

All keys are defined in `/lib/translations.ts`

## 🔍 Find and Replace Guide

Use your editor's find-and-replace to speed up the process:

### 1. Find all occurrences of hardcoded English text:
- "Home" → `{t.navbar.home}`
- "Properties" → `{t.navbar.properties}`
- "Discover Your Dream Luxury Home" → `{t.hero.title}`
- etc.

### 2. Patterns to watch for:
- Hardcoded strings in JSX: `<h2>Text</h2>`
- Object array properties: `{ label: "Option Name" }`
- Placeholder attributes: `placeholder="Search..."`
- Button/link text

## 📱 Testing the Implementation

After updating each component:

1. **Test Desktop View**
   - Open website on desktop
   - Click language selector (top right)
   - Verify all text changes to selected language
   - Check that styling is maintained

2. **Test Mobile View**
   - Open website on mobile
   - Tap menu button
   - Select language (EN or FR button)
   - Verify all visible text changes

3. **Test Functionality**
   - Forms still work correctly
   - Buttons are clickable
   - No console errors
   - Language persists on page refresh (if localStorage added)

## 🎯 Component Checklist

Copy this list and check off as you complete each:

```
NAVBAR
- [x] Already updated with language switcher
- [ ] Verify desktop dropdown works
- [ ] Verify mobile buttons work

HERO SECTION
- [ ] Title: {t.hero.title}
- [ ] Subtitle: {t.hero.subtitle}
- [ ] Search labels updated
- [ ] Dropdown options translated

FEATURED PROPERTIES
- [ ] Section title: {t.properties.featured}
- [ ] Filter labels: {t.properties.filters}
- [ ] "Browse All" button: {t.properties.browseAll}
- [ ] PropertyCard gets language prop
- [ ] "View Details" button: {t.properties.viewDetails}

PROPERTY MODAL
- [ ] Title: {t.propertyModal.details}
- [ ] "Close" button: {t.propertyModal.close}
- [ ] "Schedule a Tour": {t.propertyModal.schedule}
- [ ] Bedroom/Bathroom labels translated

ABOUT SECTION
- [ ] Title: {t.about.title}
- [ ] All paragraph text updated
- [ ] Subheadings (Our Story, Mission, Values)

SERVICES SECTION
- [ ] Title: {t.services.title}
- [ ] Each service name and description
- [ ] Service icons maintained

CONTACT SECTION
- [ ] Title: {t.contact.title}
- [ ] Form labels (name, email, message, phone)
- [ ] Button text (Send Message, etc.)
- [ ] Contact info labels (Location, Hours, etc.)

FOOTER
- [ ] All section titles
- [ ] Link labels
- [ ] Copyright/rights text

EXTRAS
- [ ] Property Categories
- [ ] Why Choose Us
- [ ] Testimonials
- [ ] Gallery
- [ ] CTA Banner
- [ ] Map Section
```

## 💡 Tips & Tricks

### 1. Use TypeScript for Safety
The `Language` type ensures you only use valid language codes:
```typescript
language: Language // Only 'en' or 'fr'
```

### 2. Translation Keys are Autocomplete-Friendly
```typescript
const t = translations[language];
t.  // TypeScript will suggest all available keys
```

### 3. Handle Missing Translations Gracefully
If a key is missing, it falls back to the key path itself. Update `/lib/translations.ts` to add missing translations.

### 4. Array Updates Pattern
For arrays like filter options or service lists:
```typescript
// Instead of hardcoding in component
const services = [
  { title: "Service 1" },
  { title: "Service 2" },
];

// Use translation keys
const services = [
  { title: t.services.luxury.title },
  { title: t.services.management.title },
];
```

## 🔧 Adding More Languages

When you're ready to add Spanish, German, etc.:

1. Add to `/lib/translations.ts`:
```typescript
export type Language = 'en' | 'fr' | 'es'; // Add 'es'

export const translations = {
  en: { ... },
  fr: { ... },
  es: {  // New language
    navbar: {
      home: 'Inicio',
      properties: 'Propiedades',
      // ... all other keys
    },
    // ... all other sections
  },
};
```

2. Update Navbar language selector:
```typescript
<button onClick={() => onLanguageChange('es')}>
  🇪🇸 Español
</button>
```

3. Update mobile buttons similarly

## 📚 Files You're Working With

- `/lib/translations.ts` - All translation content
- `/app/page.tsx` - Main component file (contains all sections)
- `/LANGUAGE_IMPLEMENTATION.md` - Full documentation
- `/COMPONENT_TRANSLATION_EXAMPLES.md` - Example implementations

## ⚠️ Common Mistakes to Avoid

1. **Don't forget the language prop**
   ```typescript
   // ❌ Wrong
   <Hero onSearch={handleSearch} onOpenListings={openListings} />
   
   // ✅ Correct
   <Hero onSearch={handleSearch} onOpenListings={openListings} language={language} />
   ```

2. **Don't mix hardcoded text with translations**
   ```typescript
   // ❌ Wrong
   <p>{t.hero.subtitle} Some hardcoded text</p>
   
   // ✅ Correct
   <p>{t.hero.subtitle}</p>
   ```

3. **Don't forget to add language to child components**
   If a component calls another component, pass the language:
   ```typescript
   <PropertyCard property={property} language={language} />
   ```

4. **Remember plural forms if needed**
   Currently handled with: `{filteredProperties.length} {t.properties.properties}`

## 🆘 Troubleshooting

### Language doesn't change on click
- Check that `onLanguageChange={setLanguage}` is properly passed to Navbar
- Verify language prop is being passed to all components

### Text shows as "undefined"
- Check the translation key path is correct
- Verify the key exists in `/lib/translations.ts`
- Check spelling of the key

### Component doesn't receive language prop
- Add `language: Language` to function parameters
- Add `language: Language` to the destructuring object
- Pass `language={language}` when rendering the component

### TypeScript errors about Language type
- Make sure to import: `import { Language } from "@/lib/translations";`
- Verify the type is used in function signatures

## 🎉 Success Indicators

You'll know it's working when:
- ✅ Language switcher appears in navbar
- ✅ Clicking EN/FR changes all visible text
- ✅ All sections render correctly in both languages
- ✅ No TypeScript errors
- ✅ No console errors
- ✅ Styling remains consistent

## 📞 Need Help?

If you get stuck on a component:
1. Check `/COMPONENT_TRANSLATION_EXAMPLES.md` for that specific component
2. Look at the Hero component (already updated as example)
3. Compare with the pattern shown in examples file
4. Verify translation key exists in `/lib/translations.ts`

---

**Estimated Time to Complete:** 2-3 hours depending on familiarity with the codebase

**Current Status:** 20% complete (Navbar done, main structure ready, all translations defined)
