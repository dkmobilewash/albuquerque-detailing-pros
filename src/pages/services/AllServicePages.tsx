import { Link } from 'react-router-dom';
import ServicePageTemplate from '../../components/ServicePageTemplate';

export function InteriorDetailingPage() {
  return (
    <ServicePageTemplate
      slug="interior-detailing"
      title="Interior Detailing"
      subtitle="Deep vacuuming, steam cleaning, stain extraction, and conditioning for every surface inside your vehicle."
      metaTitle="Interior Car Detailing Albuquerque"
      metaDescription="Professional interior car detailing in Albuquerque, NM. Steam extraction, stain removal, pet odor treatment, and UV-protectant conditioning."
      keywords="interior car detailing Albuquerque, car interior cleaning, pet odor removal"
      imageUrl="/images/amg-gle-interior-clean.webp"
      introText="Albuquerque's dry climate and intense sun are hard on interiors — fading dash plastics, cracking leather, and baking in dust and odor. Our interior detailing service is built to counter all three."
      localContext={
        <>
          <p className="text-gray-700 leading-relaxed">
            Cabin air intakes pull in whatever is blowing outside, and what's blowing outside varies a lot across the
            metro. Properties near horse pastures in{' '}
            <Link to="/corrales" className="underline hover:no-underline font-semibold">Corrales</Link> deal with hay
            dust and dander working into vents and door seals well beyond what a typical driveway sees, while vehicles
            near the farms of the{' '}
            <Link to="/north-valley" className="underline hover:no-underline font-semibold">North Valley</Link> pick
            up a faint crop residue carried on the wind during growing season — neither responds well to a quick
            vacuum alone.
          </p>
          <p className="text-gray-700 leading-relaxed">
            If dust and odor keep coming back faster than they should, it's often worth pairing a deep interior clean
            with our{' '}
            <Link to="/service/mobile-auto-detailing" className="underline hover:no-underline font-semibold">
              full mobile detail
            </Link>{' '}
            so the exterior stops tracking as much back inside, or stepping up to{' '}
            <Link to="/ceramic-coating" className="underline hover:no-underline font-semibold">ceramic coating</Link>{' '}
            if exterior dust is the bigger recurring issue.
          </p>
        </>
      }
      whatIncluded={[
        'Full vacuum of carpets, seats, and trunk',
        'Steam extraction for carpets and upholstery',
        'Leather or upholstery conditioning',
        'Vent cleaning and dust removal',
        'Window cleaning inside',
        'UV-protectant dressing for dash and trim',
      ]}
      processSteps={[
        { step: 'Full Cabin Assessment', detail: 'We check carpets, seats, and headliner for staining, assess leather or vinyl condition, and run the AC briefly to check for musty odor sources in the vents before starting.' },
        { step: 'Dry Vacuum Extraction', detail: 'We vacuum thoroughly first to pull up loose dirt and debris before introducing any moisture — wet cleaning over loose dirt just grinds it deeper into carpet fibers.' },
        { step: 'Steam and Hot-Water Extraction', detail: 'Carpets, floor mats, and cloth seats get hot-water extraction, which uses heat and suction together to lift embedded dirt and odor-causing residue that cold-water cleaning leaves behind.' },
        { step: 'Leather or Vinyl Conditioning', detail: "Leather is cleaned with a pH-balanced cleaner — never an all-purpose degreaser, which strips natural oils — and immediately conditioned to restore flexibility." },
        { step: 'Vent and Detail Pass', detail: 'We brush and low-pressure air out HVAC vents, crevices, and cupholders, then finish with UV-protectant dressing on the dash and door panels.' },
      ]}
      signsYouNeedIt={[
        'Dust blows out of your vents every time the AC or heater kicks on',
        "There's a musty or stale smell when you first get in the car",
        'Carpets or seats show visible staining from spills or pet use',
        'Dash plastics look dull, gray, or chalky instead of matte black',
        "It's been more than 3-4 months since your last interior deep clean",
      ]}
      benefits={[
        { title: 'Removes Embedded Dirt', description: "Steam extraction lifts dust and dirt that vacuuming alone can't reach." },
        { title: 'Prevents UV Damage', description: 'Conditioning treatments slow fading and cracking from intense Albuquerque sun.' },
        { title: 'Eliminates Odor', description: 'Enzyme-based treatment addresses odor at the source, not just the surface.' },
      ]}
      mythsVsFacts={[
        { myth: 'Air fresheners solve odor problems.', fact: 'Air fresheners mask odor temporarily; the source is almost always trapped in carpet padding or seat foam and needs extraction or enzyme treatment to actually remove it.' },
        { myth: 'Leather just needs to be wiped down.', fact: "Leather needs regular conditioning, not just cleaning — skipping conditioner is the single most common reason leather seats crack prematurely in a dry climate like Albuquerque's." },
        { myth: 'Vacuuming alone gets carpets clean.', fact: 'A standard vacuum only removes loose surface debris; embedded dirt and allergens require hot-water extraction to actually lift out of the fibers.' },
      ]}
      whoFor={[
        { title: 'Pet Owners', description: 'Specialized extraction for embedded pet hair and odor treatment.' },
        { title: 'Families', description: 'Deep cleaning for spills, crumbs, and daily wear from kids.' },
        { title: 'Daily Commuters', description: 'Regular upkeep for a cabin that sees hours of use every week.' },
      ]}
      professionalVsDiy="Household vacuums and all-purpose cleaners aren't built for automotive upholstery — a shop-vac lacks the suction power for true extraction, and generic cleaners can strip factory leather treatments or discolor cloth. Professional interior detailing uses extraction equipment that reaches suction levels a home vacuum can't match, plus cleaning products formulated specifically for automotive vinyl, leather, and carpet fibers."
      faqs={[
        { question: 'Can you remove old stains?', answer: 'Most stains improve significantly with steam extraction, though very old stains may need multiple treatments.' },
        { question: 'Do you treat pet odor?', answer: 'Yes, enzyme-based odor treatment is included, with ozone treatment available for severe cases.' },
        { question: 'Is steam safe for leather?', answer: 'Yes, we use controlled steam followed by conditioning to prevent drying.' },
        { question: 'How long does this take?', answer: 'Typically 1.5-3 hours depending on vehicle size and condition.' },
        { question: 'How often should I book?', answer: 'Every 8-12 weeks is typical for daily-driven vehicles.' },
      ]}
      relatedServiceSlugs={['mobile-auto-detailing', 'exterior-detailing', 'ceramic-coating']}
    />
  );
}

export function ExteriorDetailingPage() {
  return (
    <ServicePageTemplate
      slug="exterior-detailing"
      title="Exterior Detailing"
      subtitle="Hand wash, clay bar decontamination, and gloss-enhancing wax for a showroom finish."
      metaTitle="Exterior Car Detailing Albuquerque"
      metaDescription="Professional exterior car detailing in Albuquerque, NM. Two-bucket hand wash, clay bar decontamination, and premium wax protection."
      keywords="exterior car detailing Albuquerque, car wash and wax Albuquerque"
      imageUrl="/images/amg-gle-exterior-black.webp"
      introText="Albuquerque's wind-blown dust and hard water make proper exterior care essential. Our process is built to safely remove contaminants without introducing new scratches."
      localContext={
        <>
          <p className="text-gray-700 leading-relaxed">
            Not all dust is the same, and treating it that way is how paint gets scratched. West Side neighborhoods
            like{' '}
            <Link to="/paradise-hills" className="underline hover:no-underline font-semibold">Paradise Hills</Link>{' '}
            catch finer, darker grit off the volcanic escarpment near the West Mesa, while homes along the fairways in{' '}
            <Link to="/tanoan" className="underline hover:no-underline font-semibold">Tanoan</Link> pick up turf
            overspray and fertilizer residue from the golf course that behaves differently than plain road dust once
            it dries. Our pre-rinse and two-bucket method is built to float both off safely rather than grind them
            into the clear coat.
          </p>
          <p className="text-gray-700 leading-relaxed">
            If a wash alone isn't restoring the gloss you're expecting, the contamination has likely already etched
            in — that's a job for{' '}
            <Link to="/service/paint-correction" className="underline hover:no-underline font-semibold">
              paint correction
            </Link>
            , ideally followed by{' '}
            <Link to="/ceramic-coating" className="underline hover:no-underline font-semibold">ceramic coating</Link>{' '}
            so the next round of dust has a harder time bonding in the first place.
          </p>
        </>
      }
      whatIncluded={[
        'Two-bucket hand wash with pH-neutral soap',
        'Clay bar paint decontamination',
        'Wheel, tire, and trim cleaning and dressing',
        'Window cleaning outside',
        'Wax or sealant protection',
        'Door jamb wipe-down',
      ]}
      processSteps={[
        { step: 'Pre-Rinse', detail: 'A full pre-rinse floats off loose dust and grit before any contact wash, which is the single biggest factor in avoiding new swirl marks.' },
        { step: 'Two-Bucket Wash', detail: 'One bucket holds soap, the other clean rinse water with a grit guard at the bottom — the wash mitt gets rinsed against the guard between panels so trapped grit never touches paint again.' },
        { step: 'Clay Bar Decontamination', detail: 'After washing, we glide a lubricated clay bar across each panel to lift bonded contaminants — tree sap, rail dust, overspray — that sit on top of the clear coat and never come off with soap and water alone.' },
        { step: 'Wheels and Trim', detail: 'Wheels get a dedicated non-acidic cleaner safe for all finishes, tires get dressed, and trim or plastic gets restored separately from the paint process.' },
        { step: 'Dry and Protect', detail: 'We hand-dry with a clean, dedicated drying towel — never the wash mitt — and apply wax or sealant while the surface is still slightly damp for better bonding.' },
      ]}
      signsYouNeedIt={[
        'Paint feels gritty or rough to the touch even right after a wash',
        'Water sheets off instead of beading, a sign protection has worn away',
        'Visible water spot rings on the hood or roof',
        "Sap, bird droppings, or bug residue that hasn't come off with a regular wash",
        "It's been more than 8-12 weeks since the last full exterior detail",
      ]}
      benefits={[
        { title: 'Scratch-Safe Process', description: 'Two-bucket washing and clean mitts avoid the swirl marks common with automatic washes.' },
        { title: 'Removes Bonded Contaminants', description: 'Clay bar treatment lifts sap, mineral deposits, and industrial fallout washing alone misses.' },
        { title: 'Lasting Shine', description: 'Wax or sealant protection extends the clean, glossy finish between washes.' },
      ]}
      mythsVsFacts={[
        { myth: 'Any car wash soap is fine as long as it\'s soap.', fact: 'Dish soap and many generic car washes strip existing wax or sealant and can be too alkaline for clear coat; we use pH-neutral, wax-safe formulas specifically.' },
        { myth: 'Clay bar is just an upsell.', fact: 'Clay bar removes contaminants no amount of washing can — run your hand over a freshly washed panel and the grit you feel is exactly what clay bar is designed to lift.' },
        { myth: 'Automatic car washes are basically the same as hand washing.', fact: 'Brush-style automatic washes are one of the most common causes of the swirl marks we polish out during paint correction, since the same brushes drag grit across every vehicle in line.' },
      ]}
      whoFor={[
        { title: 'Daily Drivers', description: 'Regular exterior maintenance to combat constant dust exposure.' },
        { title: 'Enthusiasts', description: 'A deeper clean and shine for vehicles owners take pride in.' },
        { title: 'Pre-Sale Sellers', description: 'A glossy, clean exterior makes a strong first impression for buyers.' },
      ]}
      professionalVsDiy="The gap between a home wash and a professional exterior detail isn't effort, it's technique and product — a two-bucket method with a grit guard, pH-neutral soap, and a dedicated drying towel prevents the micro-scratching that a garden hose and sponge wash almost always introduces over time. Clay bar decontamination in particular is a step most owners have never done, and it's often the difference between paint that looks clean and paint that's actually smooth."
      faqs={[
        { question: 'Will this remove swirl marks?', answer: 'A standard exterior detail does not remove existing swirl marks; see our Paint Correction service for that.' },
        { question: 'Do you clean wheels and tires?', answer: 'Yes, wheel and tire cleaning with dressing is included.' },
        { question: 'How long does this take?', answer: 'Typically 1-2 hours depending on vehicle size and condition.' },
        { question: 'How often should I book?', answer: 'Every 2-4 weeks for maintenance washing, or every 8-12 weeks for a full exterior detail.' },
        { question: 'Can I add ceramic coating?', answer: 'Yes, ask about upgrading to our Ceramic Coating package for multi-year protection.' },
      ]}
      relatedServiceSlugs={['paint-correction', 'ceramic-coating', 'headlight-restoration']}
    />
  );
}

export function PaintCorrectionPage() {
  return (
    <ServicePageTemplate
      slug="paint-correction"
      title="Paint Correction"
      subtitle="Machine polishing that removes swirl marks, oxidation, and light scratches to restore true gloss."
      metaTitle="Paint Correction Albuquerque"
      metaDescription="Professional paint correction in Albuquerque, NM. Machine polishing removes swirl marks, oxidation, and light scratches to restore your paint's true gloss."
      keywords="paint correction Albuquerque, swirl mark removal, scratch removal car"
      imageUrl="/images/cadillac-escalade-v-exterior-black.webp"
      introText="Years of automatic car washes and Albuquerque's dust leave most vehicles with a network of fine swirl marks. Paint correction restores a flat, reflective finish by carefully leveling the clear coat."
      localContext={
        <>
          <p className="text-gray-700 leading-relaxed">
            Some of the deepest correction work we do traces back to water, not wind. Many{' '}
            <Link to="/rio-rancho" className="underline hover:no-underline font-semibold">Rio Rancho</Link> homes run
            on well water with a heavier mineral load than Albuquerque's municipal supply, and spots left to air-dry
            repeatedly can etch into the clear coat rather than just sitting on top of it. Up in the foothills,{' '}
            <Link to="/sandia-heights" className="underline hover:no-underline font-semibold">Sandia Heights</Link>{' '}
            vehicles parked under piñon trees deal with sap that, if scraped off instead of properly softened, pulls
            at the finish and leaves marks that look a lot like swirl marks once the sap itself is gone.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Both cases are worth the full correction process rather than a quick polish, and both benefit from
            finishing with{' '}
            <Link to="/ceramic-coating" className="underline hover:no-underline font-semibold">ceramic coating</Link>{' '}
            afterward — it gives mineral-laden water and sap alike a smoother, less porous surface to bond to. If the
            damage is more about dullness than etching, our{' '}
            <Link to="/service/exterior-detailing" className="underline hover:no-underline font-semibold">
              exterior detailing
            </Link>{' '}
            service may be all you need first.
          </p>
        </>
      }
      whatIncluded={[
        'Paint depth measurement',
        'Full decontamination wash and clay bar treatment',
        'Single or multi-stage machine polishing',
        'Inspection under direct and raking light',
        'Protective wax, sealant, or coating application',
      ]}
      processSteps={[
        { step: 'Paint Depth Measurement', detail: 'We use a paint thickness gauge to measure clear coat depth across every panel before touching a polisher — this tells us how much correction the paint can safely tolerate.' },
        { step: 'Full Decontamination', detail: 'A dedicated wash and clay bar pass removes every bonded contaminant first, since polishing over debris just drags it across the surface and creates new scratches.' },
        { step: 'Test Spot', detail: 'We run a test section with our planned pad-and-compound combination to confirm it achieves correction without removing more clear coat than necessary.' },
        { step: 'Machine Polishing by Stage', detail: 'Using a dual-action or rotary polisher with graduated compounds — cutting compound for heavier defects, finishing polish for final clarity — we work panel by panel, checking progress under a work light.' },
        { step: 'Inspection Under Raking Light', detail: 'We inspect every panel under direct and raking light, since swirl marks invisible under normal lighting show up clearly at an angle.' },
        { step: 'Protection Application', detail: 'Once correction is complete, we lock in the result immediately with wax, sealant, or ceramic coating before any new contamination can bond to the freshly exposed surface.' },
      ]}
      signsYouNeedIt={[
        'Paint looks dull or hazy specifically in direct sunlight, even right after washing',
        'You can see a "spiderweb" pattern of fine scratches on dark-colored paint',
        'The finish looks chalky or faded rather than glossy, especially on the hood and roof',
        "You're planning to sell or trade in the vehicle and want maximum value",
        'You want to apply ceramic coating and want the best possible base finish first',
      ]}
      benefits={[
        { title: 'Restores True Gloss', description: 'Removes the haze and swirl marks that dull an otherwise clean finish.' },
        { title: 'Removes Oxidation', description: 'Corrects the chalky, faded look caused by UV breakdown.' },
        { title: 'Boosts Resale Value', description: 'A corrected finish makes a strong first impression for buyers and appraisers.' },
      ]}
      mythsVsFacts={[
        { myth: 'Paint correction removes a layer of paint.', fact: 'Correction removes a few microns of clear coat — the top protective layer, not the color coat underneath — which is why we measure thickness first to stay well within a safe margin.' },
        { myth: 'One pass with a polisher fixes everything.', fact: 'Deeper swirl marks and oxidation typically need multiple stages with different compounds; single-stage correction only addresses light defects.' },
        { myth: 'Paint correction and ceramic coating are the same service.', fact: "Correction restores the paint's condition; ceramic coating protects whatever condition the paint is in afterward. They're complementary, not interchangeable." },
      ]}
      whoFor={[
        { title: 'Vehicles With Visible Swirl Marks', description: 'If paint looks dull or hazy in direct sunlight, correction restores clarity.' },
        { title: 'Pre-Sale Vehicles', description: 'One of the highest-return services before listing or trade-in appraisal.' },
        { title: 'Enthusiasts', description: 'For owners who want the deepest possible gloss before a ceramic coating.' },
      ]}
      professionalVsDiy="Consumer buffers and big-box polishing kits apply polish without the precision a trained eye and a paint depth gauge provide, which is exactly how DIY correction attempts burn through clear coat or leave uneven results. Professional correction measures before cutting, tests before committing to a full panel, and inspects under lighting most garages don't have."
      faqs={[
        { question: 'How many stages of correction do I need?', answer: 'We assess your paint and recommend single or multi-stage correction based on scratch depth.' },
        { question: 'Will this remove all scratches?', answer: 'Correction removes swirl marks and light scratches; deeper scratches through the clear coat need touch-up paint.' },
        { question: 'How long does this take?', answer: 'Typically 4-8 hours depending on stages and vehicle size.' },
        { question: 'Should I add ceramic coating afterward?', answer: 'Yes, we strongly recommend it to protect and preserve the corrected finish.' },
        { question: 'Is this safe for my paint?', answer: 'Yes, we measure paint depth beforehand to ensure a safe amount of clear coat is removed.' },
      ]}
      relatedServiceSlugs={['ceramic-coating', 'exterior-detailing', 'headlight-restoration']}
    />
  );
}

export function HeadlightRestorationPage() {
  return (
    <ServicePageTemplate
      slug="headlight-restoration"
      title="Headlight Restoration"
      subtitle="Removes UV oxidation and yellowing to restore clarity, safety, and curb appeal."
      metaTitle="Headlight Restoration Albuquerque"
      metaDescription="Professional headlight restoration in Albuquerque, NM. Restore clarity and night visibility with wet-sanding, polishing, and UV-resistant sealant."
      keywords="headlight restoration Albuquerque, cloudy headlights fix"
      imageUrl="/images/headlight-restoration-before-after.webp"
      introText="Cloudy, yellowed headlights are extremely common in Albuquerque's high-UV climate — and they can cut usable light output by more than half, making this a safety issue as much as a cosmetic one."
      localContext={
        <>
          <p className="text-gray-700 leading-relaxed">
            UV exposure scales with elevation, and the metro has a wide elevation range for one city. A vehicle garaged
            down near the river sees meaningfully less cumulative UV than one parked outdoors in{' '}
            <Link to="/sandia-heights" className="underline hover:no-underline font-semibold">Sandia Heights</Link>{' '}
            or the higher parts of{' '}
            <Link to="/tanoan" className="underline hover:no-underline font-semibold">Tanoan</Link>, which is part of
            why headlight oxidation often shows up earlier on foothills vehicles than their age alone would suggest.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Headlights usually aren't the only UV casualty by the time they've gone cloudy — if the surrounding paint
            looks chalky too, it's worth having us check whether{' '}
            <Link to="/service/paint-correction" className="underline hover:no-underline font-semibold">
              paint correction
            </Link>{' '}
            is warranted at the same visit, and a{' '}
            <Link to="/service/exterior-detailing" className="underline hover:no-underline font-semibold">
              full exterior detail
            </Link>{' '}
            afterward makes the restored lenses look as good as the rest of the car.
          </p>
        </>
      }
      whatIncluded={[
        'Lens oxidation assessment',
        'Wet-sanding to remove oxidized layer',
        'Progressive polishing to restore clarity',
        'UV-resistant sealant application',
        'Final clarity and finish check',
      ]}
      processSteps={[
        { step: 'Lens Oxidation Assessment', detail: 'We check how deep the oxidation has set in — surface haze responds to polishing alone, while deeper yellowing needs wet-sanding first.' },
        { step: 'Masking Surrounding Trim', detail: 'We tape off the surrounding bumper and trim to protect painted surfaces from sanding residue and compound.' },
        { step: 'Progressive Wet-Sanding', detail: 'Using progressively finer sandpaper grits with constant water lubrication, we remove the oxidized outer layer without overheating or damaging the polycarbonate lens.' },
        { step: 'Machine Polishing', detail: 'A dedicated plastic polish and buffing pad restore optical clarity, removing the fine sanding marks left behind.' },
        { step: 'UV-Resistant Sealant', detail: "We finish with a UV-cured clear sealant — this is the step most DIY kits skip, and it's the reason professional results last 1-2 years instead of a few months." },
      ]}
      signsYouNeedIt={[
        'Headlights look yellow, cloudy, or hazy from the outside',
        'Night driving visibility feels noticeably worse than it used to',
        'Headlight beams look dim or scattered rather than sharp and focused',
        'A previous DIY restoration has already started hazing over again',
        "You're preparing the vehicle for sale and want a quick, high-impact fix",
      ]}
      benefits={[
        { title: 'Improved Night Visibility', description: 'Restoring clarity significantly improves usable light output.' },
        { title: 'Longer-Lasting Results', description: 'Our UV sealant holds clarity longer than unsealed DIY kits.' },
        { title: 'Better Curb Appeal', description: 'Clear headlights make an otherwise clean vehicle look well maintained.' },
      ]}
      mythsVsFacts={[
        { myth: 'Toothpaste or a DIY kit gets the same results as professional restoration.', fact: 'DIY kits typically skip or under-apply UV sealant, which is why the haze often returns within weeks to months rather than the 1-2 years a properly sealed professional job holds.' },
        { myth: 'Cloudy headlights are just cosmetic.', fact: 'Oxidized lenses can reduce usable light output by more than half, which is a real nighttime visibility and safety issue, not just an appearance problem.' },
        { myth: 'Headlight replacement is the only real fix.', fact: 'Restoration addresses the same polycarbonate oxidation that eventually clouds replacement lenses too — for most vehicles it restores functional clarity at a fraction of replacement cost.' },
      ]}
      whoFor={[
        { title: 'Vehicles With Yellowed Lenses', description: 'If headlights look cloudy or hazy, restoration brings back clarity.' },
        { title: 'Night Drivers', description: 'Anyone concerned about reduced visibility on unlit roads.' },
        { title: 'Pre-Sale Vehicles', description: 'A quick, high-impact improvement before listing photos.' },
      ]}
      professionalVsDiy="Most DIY headlight kits include a light abrasive pad and a thin, uncured wax-based coating instead of a true UV-resistant sealant, which is why the clarity from a home kit often fades within weeks. Professional restoration wet-sands with the correct grit progression to avoid leaving sanding marks, then applies a sealant designed to actually bond and cure — the difference between a fix that lasts months and one that lasts years."
      faqs={[
        { question: 'How long do results last?', answer: 'A properly sealed restoration typically holds clarity for 1-2 years.' },
        { question: 'Is this safer than a DIY kit?', answer: 'Yes, professional restoration includes a proper UV sealant most DIY kits lack.' },
        { question: 'How long does it take?', answer: 'Typically 45-90 minutes for both headlights.' },
        { question: 'Will this improve my night visibility?', answer: 'Yes, restoring clarity significantly improves usable light output.' },
        { question: 'Can this be added to another service?', answer: 'Yes, it is a popular add-on to any exterior detailing appointment.' },
      ]}
      relatedServiceSlugs={['exterior-detailing', 'paint-correction', 'ceramic-coating']}
    />
  );
}

export function EngineBayDetailingPage() {
  return (
    <ServicePageTemplate
      slug="engine-bay-detailing"
      title="Engine Bay Detailing"
      subtitle="Safe degreasing and dressing of your engine bay for a clean, inspection-ready finish."
      metaTitle="Engine Bay Detailing Albuquerque"
      metaDescription="Professional engine bay detailing in Albuquerque, NM. Safe, low-pressure cleaning that reveals leaks and improves resale value."
      keywords="engine bay detailing Albuquerque, engine cleaning car"
      imageUrl="/images/audi-engine-bay-detail.webp"
      introText="A clean engine bay does more than look good — it makes new leaks immediately visible and signals a well-maintained vehicle to buyers and mechanics alike."
      localContext={
        <>
          <p className="text-gray-700 leading-relaxed">
            Engine bays on rural properties take on a different kind of grime than a typical city commuter. Long
            unpaved driveways common in{' '}
            <Link to="/los-ranchos" className="underline hover:no-underline font-semibold">Los Ranchos</Link> and{' '}
            <Link to="/corrales" className="underline hover:no-underline font-semibold">Corrales</Link> send fine dust
            up into the bay on every trip in and out, and active construction zones around{' '}
            <Link to="/rio-rancho" className="underline hover:no-underline font-semibold">Rio Rancho</Link> add a
            finer, more persistent layer that settles on hoses, belts, and the underside of the hood between washes.
          </p>
          <p className="text-gray-700 leading-relaxed">
            None of that needs to be a driveway project — our{' '}
            <Link to="/service/mobile-auto-detailing" className="underline hover:no-underline font-semibold">
              full mobile detail
            </Link>{' '}
            already brings everything needed for a safe, low-pressure clean on-site, and pairing it with{' '}
            <Link to="/service/exterior-detailing" className="underline hover:no-underline font-semibold">
              exterior detailing
            </Link>{' '}
            keeps the rest of the vehicle from undoing the work the next time it's driven.
          </p>
        </>
      }
      whatIncluded={[
        'Coverage of sensitive electrical components and intake',
        'Engine-safe degreaser application',
        'Low-pressure rinse and agitation',
        'Drying and visual leak inspection',
        'Protectant dressing for hoses and plastic components',
      ]}
      processSteps={[
        { step: 'Cool-Down Period', detail: 'We make sure the engine has cooled before starting — cleaning a hot engine increases the risk of thermal cracking and water intrusion into sensitive areas.' },
        { step: 'Covering Sensitive Components', detail: 'We cover or bag the air intake, alternator, and exposed electrical connectors before introducing any water or degreaser.' },
        { step: 'Engine-Safe Degreaser', detail: 'We apply a degreaser formulated for engine surfaces — not a harsh solvent or all-purpose cleaner — and let it dwell long enough to break down grease without damaging rubber hoses or plastic components.' },
        { step: 'Low-Pressure Rinse and Agitation', detail: 'A soft brush agitates stubborn grime while a low-pressure rinse, never a high-pressure wand aimed directly at connectors, clears it away safely.' },
        { step: 'Dry, Inspect, and Dress', detail: 'We dry the bay, visually inspect for leaks that were previously hidden under grime, and apply a protectant dressing to hoses and plastic trim to prevent UV cracking.' },
      ]}
      signsYouNeedIt={[
        'Visible grease or oil buildup across the engine bay',
        "You've noticed a new smell but can't locate the source",
        'The vehicle is going up for sale or trade-in soon',
        'You are preparing for a pre-purchase inspection',
        'It has been over a year since the last engine bay cleaning',
      ]}
      benefits={[
        { title: 'Reveals Leaks Early', description: 'A clean bay makes new oil or coolant leaks immediately visible.' },
        { title: 'Improves Resale Value', description: 'A clean engine bay signals a well-maintained vehicle to buyers and inspectors.' },
        { title: 'Safe for Modern Vehicles', description: 'Low-pressure application avoids damage to electronics and sensors.' },
      ]}
      mythsVsFacts={[
        { myth: 'Spraying the engine with a garden hose or pressure washer is fine.', fact: 'Direct high-pressure water on electrical connectors and the alternator is one of the most common causes of DIY engine-cleaning damage — it needs to be low-pressure and directed away from sensitive components.' },
        { myth: 'A clean engine bay is purely cosmetic.', fact: "A clean bay makes new leaks immediately visible and helps any mechanic diagnose issues faster, since they're not working through a layer of caked-on grime first." },
        { myth: "Engine cleaning isn't safe for newer vehicles.", fact: 'Done correctly with proper coverage of electrical components, it is safe for virtually all modern engines — the risk comes from technique, not the service itself.' },
      ]}
      whoFor={[
        { title: 'Pre-Sale Vehicles', description: 'A small investment with an outsized impression on buyers who check under the hood.' },
        { title: 'Vehicles Due for Inspection', description: 'A clean engine bay helps technicians spot issues faster.' },
        { title: 'Meticulous Owners', description: 'For owners who want every part of their vehicle detailed, not just the visible surfaces.' },
      ]}
      professionalVsDiy="The most common DIY engine bay mistake is treating it like washing a driveway — a hose on full blast aimed at a dirty connector is how a simple cleaning turns into an electrical problem. Professional engine detailing covers sensitive components first, uses degreasers formulated for engine surfaces rather than generic cleaners, and keeps water pressure low and directional."
      faqs={[
        { question: 'Is this safe for modern engines?', answer: 'Yes, when done with low-pressure application and proper coverage of sensitive components.' },
        { question: 'Will this help me spot leaks?', answer: 'Yes, a clean engine bay makes new leaks immediately visible.' },
        { question: 'How often should this be done?', answer: 'Once or twice a year, or before a sale or inspection.' },
        { question: 'Do you use a pressure washer directly on the engine?', answer: 'No, we avoid high-pressure application directly on electrical connectors and sensitive parts.' },
        { question: 'How long does it take?', answer: 'Typically 30-60 minutes depending on engine bay condition.' },
      ]}
      relatedServiceSlugs={['exterior-detailing', 'mobile-auto-detailing', 'fleet-commercial-detailing']}
    />
  );
}
