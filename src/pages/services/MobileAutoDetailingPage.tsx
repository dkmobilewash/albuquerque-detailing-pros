import { Link } from 'react-router-dom';
import ServicePageTemplate from '../../components/ServicePageTemplate';

export default function MobileAutoDetailingPage() {
  return (
    <ServicePageTemplate
      slug="mobile-auto-detailing"
      title="Mobile Auto Detailing"
      subtitle="A full interior and exterior detail delivered to your driveway, office, or job site anywhere in the Albuquerque metro."
      metaTitle="Mobile Auto Detailing Albuquerque"
      metaDescription="Professional mobile auto detailing in Albuquerque, NM. Our self-contained vans bring the full detailing experience directly to you."
      keywords="mobile auto detailing Albuquerque, mobile car detailing near me"
      imageUrl="/images/bmw-7-series-exterior-wash.webp"
      introText="Our mobile auto detailing service is fully self-contained, meaning we bring our own water and power directly to you. No shop drop-off, no coordinating a ride, and no waiting around — just a full detail wherever your vehicle already is."
      localContext={
        <>
          <p className="text-gray-700 leading-relaxed">
            Being self-contained matters more here than it would in a milder climate. Many Albuquerque-area HOAs,
            including gated communities like{' '}
            <Link to="/tanoan" className="underline hover:no-underline font-semibold">Tanoan</Link>, restrict
            hose-and-bucket washing in driveways outright, and a van that brings its own water and power sidesteps
            that rule entirely instead of running into it.
          </p>
          <p className="text-gray-700 leading-relaxed">
            It also means we can reach properties a shop-based detailer can't easily serve — long gravel driveways in{' '}
            <Link to="/corrales" className="underline hover:no-underline font-semibold">Corrales</Link> or large rural
            lots in <Link to="/los-ranchos" className="underline hover:no-underline font-semibold">Los Ranchos</Link>{' '}
            included. If your vehicle also needs its finish protected rather than just cleaned, pair this with{' '}
            <Link to="/ceramic-coating" className="underline hover:no-underline font-semibold">ceramic coating</Link>{' '}
            so the next wash is easier than this one.
          </p>
        </>
      }
      whatIncluded={[
        'Full interior vacuum and wipe-down',
        'Two-bucket hand wash exterior',
        'Wheel, tire, and trim cleaning',
        'Window cleaning inside and out',
        'Spray wax or premium wax protection',
        'Dashboard and trim UV-protectant dressing',
      ]}
      processSteps={[
        { step: 'Pre-Inspection Walkaround', detail: 'We check paint condition with a visual and touch test for roughness from bonded contaminants, note any existing swirl marks or trim issues, and confirm the package fits what we find.' },
        { step: 'Interior Extraction First', detail: 'We vacuum and extract the interior before washing the exterior, since opening doors during an exterior wash tracks water and grime back onto clean carpets.' },
        { step: 'Two-Bucket Exterior Wash', detail: 'We rinse first to float loose grit off the surface, then wash with a grit guard and separate rinse bucket so the wash mitt never reintroduces dirt into fresh soap.' },
        { step: 'Wheels, Jambs, and Trim', detail: "Wheels and tires are cleaned with a dedicated non-acidic wheel cleaner before the body panels, since wheel contaminants are more aggressive and we don't want cross-contamination." },
        { step: 'Final Protection and Dry', detail: 'We hand-dry with a clean microfiber to prevent water spotting, then apply spray wax or sealant depending on package before a final walkthrough with you.' },
      ]}
      signsYouNeedIt={[
        "It's been more than 10-12 weeks since your last professional detail",
        'Dust has visibly built up in your air vents or on the dashboard',
        'Water no longer beads on the hood when it rains',
        'You can feel roughness on the paint when running a clean hand over it',
        "There's a lingering odor you can't place",
      ]}
      benefits={[
        { title: 'Total Convenience', description: 'We come to your home, office, or job site — no drop-off required.' },
        { title: 'Self-Contained Equipment', description: 'Our vans carry their own water and power, keeping us HOA-friendly.' },
        { title: 'Climate-Specific Process', description: "Built around Albuquerque's sun, dust, and hard water conditions." },
      ]}
      mythsVsFacts={[
        { myth: "Mobile detailing can't do as thorough a job as an in-shop detail.", fact: 'Our vans carry the same professional-grade extraction equipment, pressure washers, and polishers a shop uses — the only difference is we bring it to you instead of the other way around.' },
        { myth: 'You need to provide water and electricity for a mobile detailer.', fact: "Our van carries its own water tank and generator, so we never tap into your home's water or power." },
        { myth: 'Mobile detailing costs more because of the convenience.', fact: "Our mobile pricing is in line with (and often below) comparable Albuquerque shop pricing, since we don't carry the overhead of a physical storefront." },
      ]}
      whoFor={[
        { title: 'Busy Professionals', description: 'Get your car detailed while you work, without losing time to a shop visit.' },
        { title: 'Families', description: 'Skip the hassle of coordinating a shop drop-off around school and activities.' },
        { title: 'Business Fleets', description: 'Keep vehicles in service with recurring on-site detailing programs.' },
      ]}
      professionalVsDiy="A driveway wash with a garden hose and sponge can't replicate what a two-bucket method, pH-balanced soap, and proper drying technique accomplish — most of the swirl marks we polish out during paint correction came from years of well-intentioned DIY washing or automatic car washes. Professional detailing also includes steps most owners skip entirely, like clay bar decontamination and UV-protectant conditioning, that prevent damage rather than just addressing it after the fact."
      faqs={[
        { question: 'Do I need to provide water or power?', answer: 'No, our vans are fully self-contained and do not rely on your home or business utilities.' },
        { question: 'How long does an appointment take?', answer: 'Most full details take 2-4 hours depending on vehicle size and condition.' },
        { question: 'Can you come to my workplace?', answer: 'Yes, we regularly detail vehicles at office parking lots and garages.' },
        { question: 'What if my HOA restricts at-home washing?', answer: 'Our self-contained vans typically comply with these restrictions since we do not use your water or drainage.' },
        { question: 'Do you offer recurring appointments?', answer: 'Yes, most customers set up a recurring schedule every 8-12 weeks.' },
      ]}
      relatedServiceSlugs={['interior-detailing', 'exterior-detailing', 'ceramic-coating']}
    />
  );
}
