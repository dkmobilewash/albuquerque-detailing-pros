import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Phone, Check, AlertTriangle, X, MapPin } from 'lucide-react';
import SEO from '../../components/SEO';
import { FAQSchema } from '../../components/SchemaMarkup';
import CeramicCoatingDiagram from '../../components/CeramicCoatingDiagram';
import RelatedServices from '../../components/RelatedServices';
import { getPhoneLink, formatPhoneDisplay } from '../../config/business';
import { useBookingModal } from '../../context/BookingModalContext';
import { locationContent } from '../../data/locations';

const TIERS = [
  { name: 'Single-Layer Coating', duration: '2 years', text: 'Entry-level nano-ceramic protection, ideal for daily drivers on a budget.' },
  { name: 'Multi-Layer Coating', duration: '3-4 years', text: 'Additional coating layers for deeper gloss and stronger chemical resistance.', featured: true },
  { name: 'Premium Coating + Wheels/Trim', duration: '5+ years', text: 'Our longest-lasting protection, including wheel and trim ceramic sealant.' },
];

const PROCESS_STEPS = [
  { step: 'Full Wash & Decontamination', text: 'Two-bucket hand wash and clay bar treatment remove all surface contaminants.' },
  { step: 'Paint Correction', text: 'Machine polishing removes existing swirl marks and oxidation before coating.' },
  { step: 'Surface Prep', text: 'Panel wipe-down removes any polishing oils so the coating bonds properly.' },
  { step: 'Coating Application', text: 'Professional-grade ceramic coating is applied panel by panel by hand.' },
  { step: 'Cure Time', text: 'The vehicle is kept dry and undisturbed while the coating cures and bonds.' },
];

const COMPARISON = [
  { name: 'Carnauba Wax', durability: '3-4 months', hydrophobic: 'Moderate', chemicalResistance: 'Low', maintenance: 'Reapply every 2-3 months' },
  { name: 'Synthetic Sealant', durability: '4-6 months', hydrophobic: 'Good', chemicalResistance: 'Moderate', maintenance: 'Reapply twice a year' },
  { name: 'Ceramic Coating', durability: '2-5+ years', hydrophobic: 'Excellent', chemicalResistance: 'High', maintenance: 'Rinse-only washing, annual inspection' },
  { name: 'Paint Protection Film (PPF)', durability: '5-10 years', hydrophobic: 'None on its own', chemicalResistance: 'Moderate', maintenance: 'Physical impact protection only, not chemical' },
];

const MAINTENANCE_REQUIREMENTS = [
  'Avoid washing for at least 7-10 days after application while the coating fully cures and cross-links — washing too early can disrupt the bond before it sets.',
  'Use only pH-neutral car wash soap. Anything alkaline or acidic can degrade the hydrophobic topcoat over time.',
  "Skip automatic car washes with wax-additive \"protectant\" sprays — many contain fillers that sit on top of the coating and interfere with its performance rather than add to it.",
  'A quick rinse-only wash is often enough for routine maintenance, since dust and light grime don\'t bond to a coated surface the way they do to bare clear coat.',
  'Have the coating inspected annually. Sheeting and beading naturally diminish over the years even when the underlying protection layer is still largely intact.',
];

const COMMON_MISTAKES = [
  { title: 'Washing Within the First Week', description: 'Washing before the coating fully cures can disrupt the cross-linking process before the bond is complete.' },
  { title: 'Using Dish Soap or Degreasers', description: "These strip the coating's hydrophobic topcoat over time, even though the underlying ceramic layer often survives." },
  { title: 'Assuming "Coated" Means "Never Wash"', description: 'The coating reduces how aggressively contaminants bond, but it does not eliminate the need for maintenance washing entirely.' },
  { title: 'Applying Over Existing Wax or Sealant', description: 'Old wax or sealant has to be fully stripped first, or the ceramic coating bonds to that layer instead of the clear coat itself.' },
  { title: 'Expecting It to Stop Rock Chips', description: 'Ceramic coating is a chemical and UV protectant, not an impact-resistant film — paint protection film (PPF) is the right tool for that job.' },
];

const SIGNS_NEEDS_MAINTENANCE = [
  'Water no longer beads tightly on the surface — it sheets instead',
  'Dust and dirt stick more than they used to and no longer rinse off easily',
  "It's been 2+ years since application without a maintenance inspection",
  'Visible swirl marks have started appearing despite the coating',
];

const FAQS = [
  { question: 'How long does ceramic coating last in Albuquerque\'s climate?', answer: 'Between 2 and 5+ years depending on the tier selected, with proper maintenance washing.' },
  { question: 'Does ceramic coating prevent scratches?', answer: 'It adds a sacrificial, scratch-resistant layer but does not make paint scratch-proof.' },
  { question: 'Do I need paint correction first?', answer: 'Yes, we correct existing swirl marks and oxidation before applying the coating since it locks in the current condition of the paint.' },
  { question: 'How long does the full process take?', answer: 'Typically one to two full days depending on correction needs and coating tier.' },
  { question: 'Is ceramic coating worth it in New Mexico?', answer: 'For most vehicles parked outdoors, yes — the multi-year UV and hard-water protection pays for itself compared to repeated wax application.' },
  { question: 'Can ceramic coating be applied to wheels and trim?', answer: 'Yes, our Premium tier includes wheel and trim ceramic sealant.' },
  { question: 'Do I still need to wash my car after coating?', answer: 'Yes, regular washing is still needed, though the coating makes it faster and easier.' },
  { question: 'What can damage or void a ceramic coating?', answer: 'Improper washing with harsh chemicals or abrasive tools can shorten the coating\'s lifespan.' },
];

export default function CeramicCoatingPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const { openBookingModal } = useBookingModal();

  return (
    <div className="pt-28 pb-0">
      <SEO
        title="Ceramic Coating"
        description="Multi-year nano-ceramic paint protection in Albuquerque, NM, engineered for intense sun, dust, and hard water. Protect your vehicle's finish for years, not months."
        keywords="ceramic coating Albuquerque, nano ceramic coating car, paint protection Albuquerque"
      />
      <FAQSchema faqs={FAQS} id="schema-faq-ceramic-coating-page" />

      <section
        className="relative py-20 bg-black text-white bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.75), rgba(0,0,0,0.9)), url('/images/bmw-4-series-coupe-exterior-gray.webp')`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Ceramic Coating Built for New Mexico</h1>
          <p className="text-lg text-gray-300 mb-8">
            Multi-year nano-ceramic paint protection engineered for intense sun, dust, and hard water.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={openBookingModal} className="bg-white text-black px-6 py-3 rounded-md font-semibold hover:bg-gray-200">
              Book Now
            </button>
            <a href={getPhoneLink()} className="flex items-center gap-2 border border-white px-6 py-3 rounded-md font-semibold hover:bg-white/10">
              <Phone className="w-4 h-4" /> {formatPhoneDisplay()}
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-4 text-center">What Is Ceramic Coating?</h2>
        <p className="text-gray-700 leading-relaxed text-center">
          Ceramic coating is a liquid polymer that chemically bonds with your vehicle's clear coat, creating a
          hard, hydrophobic layer of protection. Unlike wax or sealant, which sit on top of the paint and break
          down within months, a professional-grade ceramic coating bonds at the molecular level and holds up for
          years against Albuquerque's intense UV, dust, and hard water.
        </p>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="text-2xl font-bold mb-2 text-center">How Ceramic Coating Actually Works</h2>
          <p className="text-gray-700 leading-relaxed">
            Ceramic coating is built around silicon dioxide (SiO2) or titanium dioxide (TiO2) nanoparticles
            suspended in a liquid carrier. When applied to clean, correctly prepped paint, these particles
            cross-link into a thin, hard layer that chemically bonds to the clear coat rather than just sitting
            on top of it the way wax does. That bond is what produces the hydrophobic effect — water beads
            tightly and rolls off instead of sheeting across the surface, carrying dust and light grime with it.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Coating hardness is typically measured on the pencil hardness scale, with professional-grade coatings
            rated around 9H. For comparison, factory clear coat alone sits closer to 2H-4H. That added surface
            hardness is what makes coated paint more resistant to fine scratching from washing and light contact —
            though it doesn't make paint immune to rock chips or deep scratches, which go well beyond what any
            surface coating can stop.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-8 text-center">See the Difference</h2>
        <CeramicCoatingDiagram />
      </section>

      <section className="py-16 bg-gray-50 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-8 text-center">Coating Tiers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {TIERS.map((tier) => (
            <div key={tier.name} className={`border rounded-lg p-6 ${tier.featured ? 'border-black border-2' : 'border-gray-200'}`}>
              {tier.featured && (
                <span className="inline-block bg-black text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                  MOST POPULAR
                </span>
              )}
              <h3 className="font-bold text-lg mb-1">{tier.name}</h3>
              <p className="text-sm font-semibold text-gray-500 mb-3">{tier.duration} protection</p>
              <p className="text-sm text-gray-600">{tier.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-8 text-center">Ceramic Coating vs. the Alternatives</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 pr-4 font-semibold">Protection</th>
                <th className="text-left py-3 pr-4 font-semibold">Durability</th>
                <th className="text-left py-3 pr-4 font-semibold">Hydrophobic Effect</th>
                <th className="text-left py-3 pr-4 font-semibold">Chemical Resistance</th>
                <th className="text-left py-3 font-semibold">Maintenance</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.name} className={`border-b border-gray-100 ${row.name === 'Ceramic Coating' ? 'bg-gray-50 font-medium' : ''}`}>
                  <td className="py-3 pr-4">{row.name}</td>
                  <td className="py-3 pr-4 text-gray-600">{row.durability}</td>
                  <td className="py-3 pr-4 text-gray-600">{row.hydrophobic}</td>
                  <td className="py-3 pr-4 text-gray-600">{row.chemicalResistance}</td>
                  <td className="py-3 text-gray-600">{row.maintenance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-4">
          PPF and ceramic coating solve different problems — PPF absorbs physical impact like rock chips, while
          ceramic coating protects against UV, chemical staining, and hard water. Many vehicles use both.
        </p>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8 text-center">Our Application Process</h2>
          <ol className="space-y-4">
            {PROCESS_STEPS.map((item, index) => (
              <li key={item.step} className="flex gap-4 bg-white border border-gray-200 rounded-lg p-5">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{item.step}</h3>
                  <p className="text-sm text-gray-600">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-8 text-center">Caring for Your Coating After Application</h2>
        <ul className="space-y-3">
          {MAINTENANCE_REQUIREMENTS.map((item) => (
            <li key={item} className="flex items-start gap-2 bg-gray-50 border border-gray-200 rounded-lg p-4 text-sm text-gray-700">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8 text-center">Mistakes That Shorten Coating Life</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {COMMON_MISTAKES.map((item) => (
              <div key={item.title} className="bg-white border border-gray-200 rounded-lg p-6">
                <X className="w-6 h-6 text-red-500 mb-3" />
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-8 text-center">Signs Your Coating Needs a Maintenance Check</h2>
        <ul className="space-y-3">
          {SIGNS_NEEDS_MAINTENANCE.map((sign) => (
            <li key={sign} className="flex items-start gap-3 bg-gray-50 border border-gray-200 rounded-lg p-4">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-gray-700">{sign}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Why It Matters in New Mexico's Climate</h2>
        <ul className="space-y-3">
          {[
            "Albuquerque's elevation means significantly more intense UV exposure than lower-elevation cities.",
            'Mineral-rich water leaves hard water spots that etch into unprotected paint under the sun.',
            'Wind-blown dust settles constantly, and a ceramic surface resists it bonding as aggressively.',
            'Wax and sealant break down faster in high-UV, low-humidity conditions than in milder climates.',
          ].map((point) => (
            <li key={point} className="flex items-start gap-2 text-gray-700">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              {point}
            </li>
          ))}
        </ul>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="text-2xl font-bold mb-2 text-center">Where It Pays Off Fastest Across the Metro</h2>
          <p className="text-gray-700 leading-relaxed">
            Coating priority isn't the same everywhere we work. In{' '}
            <Link to="/sandia-heights" className="underline hover:no-underline font-semibold">Sandia Heights</Link>{' '}
            and the higher parts of{' '}
            <Link to="/tanoan" className="underline hover:no-underline font-semibold">Tanoan</Link>, elevation alone
            pushes UV exposure well above the valley floor, which is where we see coated paint hold its gloss longest
            compared to waxed paint parked the same way. In{' '}
            <Link to="/rio-rancho" className="underline hover:no-underline font-semibold">Rio Rancho</Link>, the
            payoff shows up differently — mesa wind and construction dust bond far less aggressively to a coated
            surface than to bare clear coat, which is why rinse-only maintenance actually works there.
          </p>
          <p className="text-gray-700 leading-relaxed">
            If your paint already shows swirl marks or oxidation, start with{' '}
            <Link to="/service/paint-correction" className="underline hover:no-underline font-semibold">
              paint correction
            </Link>{' '}
            first — coating locks in whatever condition the paint is in when it's applied, so correcting it
            beforehand is what makes the multi-year protection actually worth it.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-2 text-center">Available Throughout the Albuquerque Metro</h2>
          <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
            Ceramic coating is available at your home, office, or job site anywhere in our service area.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {locationContent.map((location) => (
              <Link
                key={location.slug}
                to={`/${location.slug}/ceramic-coating`}
                className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium hover:border-black"
              >
                <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0" />
                {location.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FAQS.map((faq, index) => (
              <div key={faq.question} className="border border-gray-200 rounded-lg bg-white">
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  className="w-full flex justify-between items-center text-left px-5 py-4 font-semibold"
                >
                  {faq.question}
                  <ChevronDown className={`w-5 h-5 flex-shrink-0 transition-transform ${openFaqIndex === index ? 'rotate-180' : ''}`} />
                </button>
                {openFaqIndex === index && <p className="px-5 pb-4 text-sm text-gray-600">{faq.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-black text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Protect Your Paint for Years, Not Months</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={openBookingModal} className="bg-white text-black px-6 py-3 rounded-md font-semibold hover:bg-gray-200">
              Book Now
            </button>
            <a href={getPhoneLink()} className="flex items-center gap-2 border border-white px-6 py-3 rounded-md font-semibold hover:bg-white/10">
              <Phone className="w-4 h-4" /> Call {formatPhoneDisplay()}
            </a>
          </div>
        </div>
      </section>

      <RelatedServices slugs={['paint-correction', 'exterior-detailing', 'headlight-restoration']} />
    </div>
  );
}
