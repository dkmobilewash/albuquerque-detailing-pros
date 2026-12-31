import type { FAQItem } from '../types';

export interface ClientStory {
  title: string;
  text: string;
  quote: string;
}

export interface LocationProcessStep {
  step: string;
  description: string;
}

export interface VehicleChallenge {
  title: string;
  description: string;
}

export interface LocationContent {
  name: string;
  slug: string;
  heroTitle: string;
  heroSubtitle: string;
  seoTitle: string;
  seoDescription: string;
  environment: string;
  neighborhoodGuide: [string, string];
  vehicleChallenges: VehicleChallenge[];
  maintenanceTips: string[];
  whyUs: [string, string];
  clientStories: ClientStory[];
  whatSetsUsApart: string;
  process: LocationProcessStep[];
  founderText: string;
  faqs: FAQItem[];
  /** Slugs of the 2 services most relevant to this area's specific conditions. */
  recommendedServiceSlugs: [string, string];
  /** Slugs of 2-3 nearby location pages worth cross-linking to. */
  nearbyAreaSlugs: string[];
}

const DEFAULT_PROCESS: LocationProcessStep[] = [
  { step: 'Book Online or by Phone', description: 'Tell us your vehicle, package, and preferred time — most appointments are confirmed within 24 hours.' },
  { step: 'We Arrive Fully Equipped', description: 'Our self-contained van brings its own water and power, so no setup is needed on your end.' },
  { step: 'Assessment & Walkthrough', description: 'We do a quick walkaround with you to note any specific concerns before starting.' },
  { step: 'Detailing Service', description: 'We complete your selected package on-site, typically in 1-4 hours depending on scope.' },
  { step: 'Final Walkthrough & Payment', description: 'We review the results with you and collect payment only once you are satisfied.' },
];

const FOUNDER_TEXT =
  "Albuquerque Detailing Pros was built around one idea: New Mexico's climate is uniquely hard on vehicles, and most detailing services weren't designed for it. We built our process specifically around the sun, dust, and hard water our neighbors deal with every day.";

export const locationContent: LocationContent[] = [
  {
    name: 'Albuquerque',
    slug: 'albuquerque',
    heroTitle: 'Mobile Auto Detailing in Albuquerque, NM',
    heroSubtitle: 'Professional detailing that comes to your driveway, office, or job site anywhere in the metro.',
    seoTitle: 'Mobile Auto Detailing Albuquerque NM | Albuquerque Detailing Pros',
    seoDescription:
      'Professional mobile auto detailing in Albuquerque, NM. Interior detailing, ceramic coating, and paint correction that comes to you. Book online today.',
    environment:
      "Albuquerque's high desert elevation means intense UV exposure, dry air, and seasonal dust that ages paint and interiors faster than milder climates.",
    neighborhoodGuide: [
      "Albuquerque sits at roughly 5,300 feet above sea level in a high desert basin along the Rio Grande, flanked by the Sandia Mountains to the east and the West Mesa escarpment across the river. UV intensity increases measurably with elevation, which is part of why paint and interior surfaces here degrade faster than in a lower-elevation city, even one that feels hotter.",
      "The metro isn't uniform, though. Older, tree-lined neighborhoods like Nob Hill, the UNM area, and parts of Downtown get real afternoon shade, while newer Northeast Heights and West Side developments have younger trees and more direct sun on parked vehicles. Spring also brings sustained valley winds that lift dust off the West Mesa, and the summer monsoon season (July through September) often starts with a wall of blowing dust ahead of the rain — a pattern that leaves a gritty film on anything parked outside.",
    ],
    vehicleChallenges: [
      {
        title: 'Monsoon Dust-and-Rain Combo',
        description:
          'When a monsoon cell approaches, the leading gust front kicks up loose dust before any rain falls. If that rain then hits a dust-covered hood, it turns into a thin layer of mud that dries into the clear coat unless it gets rinsed off quickly.',
      },
      {
        title: 'Elevation-Accelerated UV Fading',
        description:
          "At this elevation, dashboard plastics and leather see significantly more cumulative UV exposure per year than at sea level, which is why interior fading and cracking often shows up earlier than a vehicle's age alone would suggest.",
      },
      {
        title: 'Municipal Water Hardness',
        description:
          "Albuquerque's water supply has moderate mineral content. Left to air-dry on a hood or windshield, it leaves behind the pale, ring-shaped deposits we remove constantly during exterior details.",
      },
      {
        title: 'Winter De-Icer Residue',
        description:
          "The city treats arterial roads like Lomas, Central, and the I-25/I-40 interchange with magnesium chloride during winter storms. That brine splashes up into wheel wells and lower panels, and left in place it accelerates corrosion on brake lines and exposed metal far faster than plain snowmelt would.",
      },
    ],
    maintenanceTips: [
      'Keep a microfiber towel in your vehicle during monsoon season (July-September) to wipe down mirrors and windows if you get caught in a dust-then-rain cycle before a proper wash.',
      "If you're on the East Side with mature shade trees, you can often stretch to a 10-12 week detailing interval; West Side and Northeast Heights homes with younger trees typically do better every 8 weeks.",
      'Avoid washing between 11am and 4pm in summer — water evaporates fast enough at this elevation that hard water spotting sets in before you can dry the whole vehicle.',
      'If your vehicle is garaged, ventilate it before getting in during summer — interior temperatures in a closed Albuquerque garage can still climb well above the outside temperature.',
    ],
    whyUs: [
      "We built our business around Albuquerque's specific conditions — the sun that fades interiors, the dust that scratches paint if wiped instead of washed, and the hard water that etches into a hood left un-dried in the sun.",
      'As a locally based, mobile-only operation, we know which neighborhoods deal with more dust, which HOAs restrict at-home washing, and how to schedule around the city\'s traffic patterns to get to you on time.',
    ],
    clientStories: [
      {
        title: 'A Nob Hill Daily Driver',
        text: 'A customer near Nob Hill had gone over a year without a professional detail on their commuter car. We started with a Gold Standard package to reset the baseline.',
        quote: "I didn't realize how much dust had built up in my vents until it was gone. Car feels brand new.",
      },
      {
        title: 'A Downtown Professional\'s Schedule',
        text: 'A downtown Albuquerque professional needed service that didn\'t require taking time off work. We detailed the vehicle in their office parking garage during the day.',
        quote: 'I never had to leave my desk. That alone is worth it.',
      },
      {
        title: 'Pre-Sale Detail in the Northeast Heights',
        text: 'Before listing a vehicle for sale, a Northeast Heights customer booked our Masterpiece Detail to maximize their asking price.',
        quote: 'Sold within a week of listing, and I think the detail made a real difference in the photos.',
      },
    ],
    whatSetsUsApart:
      'We are mobile-only, self-contained, and built our process around Albuquerque conditions specifically — not a generic detailing checklist imported from a different climate.',
    process: DEFAULT_PROCESS,
    founderText: FOUNDER_TEXT,
    recommendedServiceSlugs: ['ceramic-coating', 'exterior-detailing'],
    nearbyAreaSlugs: ['rio-rancho', 'north-valley', 'tanoan'],
    faqs: [
      { question: 'Do you serve all of Albuquerque, including the Northeast Heights and West Side?', answer: 'Yes, we serve the entire Albuquerque metro including the Northeast Heights, West Side, Downtown, and surrounding neighborhoods.' },
      { question: 'How quickly can I get an appointment in Albuquerque?', answer: 'Most Albuquerque appointments are available within 2-4 business days, sometimes sooner.' },
      { question: 'Do you handle HOA communities in Albuquerque?', answer: 'Yes, our self-contained vans comply with most HOA restrictions on at-home washing since we bring our own water and power.' },
      { question: 'What if I am at work during the day?', answer: 'We can detail your vehicle at your office parking lot or garage — many Albuquerque customers book daytime appointments while at work.' },
    ],
  },
  {
    name: 'Rio Rancho',
    slug: 'rio-rancho',
    heroTitle: 'Mobile Auto Detailing in Rio Rancho, NM',
    heroSubtitle: 'Skip the drive into Albuquerque — professional detailing comes directly to your Rio Rancho driveway.',
    seoTitle: 'Mobile Auto Detailing Rio Rancho NM | Albuquerque Detailing Pros',
    seoDescription:
      'Mobile car detailing in Rio Rancho, NM. Full detail, ceramic coating, and interior cleaning at your home or office. Book your Rio Rancho appointment today.',
    environment:
      "Rio Rancho's mesa-top location means more direct wind exposure and construction dust from the city's continued growth, both hard on parked vehicles.",
    neighborhoodGuide: [
      "Rio Rancho sits on a mesa above the Rio Grande valley, northwest of Albuquerque in Sandoval County. The city was originally platted as a large master-planned development starting in the 1960s, which is part of why it has such wide streets and large subdivisions compared to Albuquerque's older neighborhoods — but it also means many streets and yards have less mature tree cover, so vehicles get more direct sun and wind exposure than in established Albuquerque neighborhoods of the same age.",
      "As one of the fastest-growing cities in New Mexico, Rio Rancho has a lot of active construction — new subdivisions, road work, and commercial development that kick up fine dust well beyond the immediate job site. Intel's semiconductor plant and the surrounding business park also bring steady commuter and contractor traffic along Unser and Paseo del Norte, both of which see more dust and debris than quieter residential streets.",
    ],
    vehicleChallenges: [
      {
        title: 'Construction Dust From Ongoing Development',
        description:
          "Rio Rancho's rapid growth means it's rare to be more than a mile or two from an active construction site, and fine dust from grading and new-home building travels further than people expect on windy mesa days.",
      },
      {
        title: 'Mesa Wind Exposure',
        description:
          'Being up on the mesa rather than down in the sheltered Rio Grande valley means Rio Rancho catches more sustained wind, which deposits dust faster and makes any existing swirl marks more noticeable in direct sun.',
      },
      {
        title: 'Longer Commute Wear',
        description:
          'Many residents commute into Albuquerque daily via Hwy 528, Paseo del Norte, or Alameda, adding highway miles that accumulate bug splatter, brake dust, and interior wear faster than a short in-town commute.',
      },
      {
        title: 'Well-Water Mineral Content',
        description:
          "Rio Rancho draws much of its municipal supply from groundwater wells rather than the Rio Grande surface water Albuquerque blends in, and well water here tends to carry a different, sometimes heavier mineral load. That shows up as more stubborn spotting on vehicles washed with a hose at home and left to air-dry.",
      },
    ],
    maintenanceTips: [
      'If you live near an active subdivision under construction, consider a shorter 6-8 week exterior interval rather than the standard 8-12 weeks until the dust settles.',
      'Rinse your front bumper and grille after highway commutes to keep bug residue from etching into clear coat, especially in summer when insect activity peaks.',
      'Reposition any sprinklers so they do not hit your parked vehicle — a common issue in newer subdivisions where landscaping is still being adjusted.',
      'Ceramic coating is worth prioritizing here specifically because of the wind-driven dust — it meaningfully reduces how aggressively dust bonds to the clear coat between washes.',
    ],
    whyUs: [
      'Rio Rancho residents already deal with a longer commute into Albuquerque for work and errands — we remove one more trip by coming directly to you.',
      "We've serviced Rio Rancho's newer developments and older neighborhoods alike, and understand the mesa wind and construction dust unique to the area.",
    ],
    clientStories: [
      {
        title: 'A Growing Family in Rio Rancho',
        text: 'A family with two kids and a dog needed a recurring interior detailing schedule to keep up with daily wear.',
        quote: 'Having them come to us every couple months instead of us driving somewhere has been a game changer.',
      },
      {
        title: 'New Construction Dust',
        text: 'A customer in a newer Rio Rancho development was dealing with heavy construction dust settling on their car daily.',
        quote: 'The ceramic coating made a noticeable difference in how easy it is to keep the dust off now.',
      },
      {
        title: 'Highway Commuter Bug and Tar Removal',
        text: 'A daily highway commuter needed regular front-end bug and tar removal as part of their exterior maintenance.',
        quote: 'They always get the front bumper spotless, which used to be the hardest part to clean myself.',
      },
    ],
    whatSetsUsApart: 'We understand Rio Rancho\'s specific mix of mesa wind exposure and new-development dust, and tailor our exterior process accordingly.',
    process: DEFAULT_PROCESS,
    founderText: FOUNDER_TEXT,
    recommendedServiceSlugs: ['paint-correction', 'ceramic-coating'],
    nearbyAreaSlugs: ['albuquerque', 'corrales'],
    faqs: [
      { question: 'Do you serve all of Rio Rancho?', answer: 'Yes, including established neighborhoods and newer developments throughout the city.' },
      { question: 'Is mobile detailing allowed in my Rio Rancho HOA?', answer: 'Our self-contained vans typically comply with HOA restrictions on hose-and-bucket washing since we bring our own water and power.' },
      { question: 'How far in advance should I book?', answer: 'We recommend booking 3-5 days ahead, though we can often accommodate sooner.' },
      { question: 'Do you offer recurring service in Rio Rancho?', answer: 'Yes, many Rio Rancho customers set up a recurring schedule every 8-12 weeks.' },
    ],
  },
  {
    name: 'Corrales',
    slug: 'corrales',
    heroTitle: 'Mobile Auto Detailing in Corrales, NM',
    heroSubtitle: 'Detailing built for the dust and rural roads of Corrales.',
    seoTitle: 'Mobile Auto Detailing Corrales NM | Albuquerque Detailing Pros',
    seoDescription:
      'Mobile auto detailing in Corrales, NM, built for the dust and dirt roads of the area. Interior and exterior detailing at your property.',
    environment:
      "Corrales' rural roads, irrigation ditches, and agricultural dust create heavier buildup on vehicles than paved city neighborhoods.",
    neighborhoodGuide: [
      'Corrales is a historic village along the Rio Grande bosque, known for its network of acequias — the centuries-old irrigation ditches that still water many properties today. That agricultural heritage means a lot of homes sit on large lots with long dirt or gravel driveways, horse pastures, and orchards, a very different environment for a vehicle than a paved city street.',
      'Because Corrales sits between the river and the West Mesa, it gets both the moisture and mud from acequia irrigation in spring and summer and the dry, blowing dust typical of the surrounding high desert the rest of the year. Corrales Road is paved, but many side streets and driveways are not, so dust and fine sediment work their way into wheel wells and door seals more than in denser Albuquerque neighborhoods.',
    ],
    vehicleChallenges: [
      {
        title: 'Acequia Irrigation Mud',
        description:
          "When acequias are running during irrigation season, overspray and runoff can splash to lower panels and wheel wells, and that fine silty mud dries hard if it isn't rinsed off promptly.",
      },
      {
        title: 'Unpaved Driveway Dust',
        description:
          'Long gravel or dirt driveways common on Corrales properties mean a vehicle kicks up its own dust on the way in and out, settling into the undercarriage and lower panels on every trip.',
      },
      {
        title: 'Horse Property Debris',
        description:
          "Properties with horses or livestock often have additional organic debris — hay, dust, and dander — that settles into a parked vehicle's cabin filter and door seals beyond what a typical residential property sees.",
      },
      {
        title: 'Open-Range Livestock Encounters',
        description:
          "Corrales still enforces an open-range ordinance in parts of the village, meaning livestock can legally be on or near the roadway. Vehicles parked near pastures or along quieter lanes pick up manure splash and mud kicked up by passing horses, which needs different cleanup than typical road grime.",
      },
    ],
    maintenanceTips: [
      'Rinse your undercarriage and wheel wells after acequia irrigation season (typically spring through early fall) to prevent silty mud from drying and trapping moisture against metal components.',
      'If your driveway is unpaved, consider a slightly shorter wash interval — every 6-8 weeks rather than 8-12 — since dust accumulates from your own driving, not just ambient conditions.',
      'Check and clean your cabin air filter more often than the standard interval if you are near livestock or hay storage, since organic dust clogs it faster than mineral dust alone.',
      'Ceramic coating is particularly useful on Corrales properties since it makes rinsing off dried mud significantly faster and less abrasive to the paint.',
    ],
    whyUs: [
      'Corrales properties often have long dirt or gravel driveways, and we come fully equipped to work in that setting without needing a paved surface.',
      'We understand the unique dust and mud conditions of irrigation season and adjust our exterior process to handle heavier buildup.',
    ],
    clientStories: [
      {
        title: 'A Corrales Horse Property',
        text: 'A customer with a large rural property needed regular detailing to keep up with dust and mud from farm activity.',
        quote: 'They never mind the dirt driveway or the mud — very easy to work with.',
      },
      {
        title: 'Irrigation Season Mud',
        text: 'A Corrales resident near an acequia dealt with recurring mud splash on their vehicle\'s lower panels.',
        quote: 'They know exactly what to focus on around here, way more than a generic car wash.',
      },
      {
        title: 'Protecting an Investment',
        text: 'A Corrales customer wanted ceramic coating specifically to reduce how often mud and dust bonded to the paint.',
        quote: 'Cleanup between details is so much faster now.',
      },
    ],
    whatSetsUsApart: 'We are comfortable working on unpaved driveways and understand Corrales-specific mud and dust conditions that a standard city-based detailer might not.',
    process: DEFAULT_PROCESS,
    founderText: FOUNDER_TEXT,
    recommendedServiceSlugs: ['interior-detailing', 'exterior-detailing'],
    nearbyAreaSlugs: ['rio-rancho', 'north-valley', 'los-ranchos'],
    faqs: [
      { question: 'Can you work on a dirt or gravel driveway?', answer: 'Yes, our van is fully self-contained and works well on unpaved surfaces.' },
      { question: 'Do you handle heavy mud buildup?', answer: 'Yes, our exterior process is adjusted for heavier mud and dust common in Corrales.' },
      { question: 'How often should I book given the dust here?', answer: 'Many Corrales customers book every 6-8 weeks given the heavier dust and mud exposure.' },
      { question: 'Do you offer ceramic coating for rural properties?', answer: 'Yes, and it is one of our most popular options for Corrales customers dealing with recurring dust and mud.' },
    ],
  },
  {
    name: 'North Valley',
    slug: 'north-valley',
    heroTitle: 'Mobile Auto Detailing in the North Valley',
    heroSubtitle: "Detailing that understands the North Valley's rural charm and dusty roads.",
    seoTitle: 'Mobile Auto Detailing North Valley Albuquerque | Albuquerque Detailing Pros',
    seoDescription:
      'Mobile car detailing in the North Valley of Albuquerque. Interior and exterior detailing built for the dust and unpaved roads of the area.',
    environment:
      "The North Valley's mix of paved and unpaved roads and proximity to agricultural land means heavier seasonal dust than denser city neighborhoods.",
    neighborhoodGuide: [
      "The North Valley sits along the Rio Grande just north of Downtown Albuquerque, and it's kept much of its original agricultural character — large lots, acequias, and working farms like Los Poblanos Historic Inn & Organic Farm, one of the area's best-known landmarks. That mix of in-town convenience and rural land use is part of what makes it such a distinct part of the metro.",
      'Rio Grande Boulevard is the main spine running through the neighborhood, lined with mature cottonwoods that provide more shade than newer parts of the city — which helps slow UV-related fading on parked vehicles. But proximity to farmland and irrigation ditches still means more seasonal dust and occasional mud than denser, paved neighborhoods closer to the city core.',
    ],
    vehicleChallenges: [
      {
        title: 'Seasonal Agricultural Dust',
        description:
          'Planting and harvest season on nearby farmland sends fine dust through the area at specific times of year, often more concentrated than the general valley-wide dust level.',
      },
      {
        title: 'Acequia-Adjacent Mud',
        description:
          "Properties near active irrigation ditches see similar mud-and-overspray issues to Corrales, just on a smaller scale given the North Valley's proximity to the urban core.",
      },
      {
        title: 'Longer Unpaved Driveways',
        description:
          'Many North Valley properties have longer driveways than typical city lots, meaning more self-generated dust on every trip in and out.',
      },
      {
        title: 'Lavender and Crop Residue',
        description:
          "Properties near working farms like Los Poblanos pick up more than dust during growing season — lavender and crop residue carried on the wind can leave a faint, sticky film on paint and windshields that a plain water rinse does not fully lift.",
      },
    ],
    maintenanceTips: [
      'Time washes around planting and harvest seasons on nearby farms if you are close to active agricultural land — dust levels noticeably spike during those windows.',
      'Take advantage of the North Valley\'s mature tree cover by parking in shade when possible; it measurably slows the UV fading that hits West Side and Northeast Heights vehicles faster.',
      'Rinse wheel wells regularly if your property borders an acequia, especially during the irrigation season from spring through early fall.',
      'A standard 8-12 week detailing interval works well for most North Valley properties, shifting to 6-8 weeks for homes directly adjacent to active farmland.',
    ],
    whyUs: [
      'We know which North Valley streets stay unpaved and adjust scheduling and process to match the heavier dust load in the area.',
      'Many North Valley properties have larger lots and longer driveways — our self-contained van has no trouble accommodating that.',
    ],
    clientStories: [
      {
        title: 'A Los Poblanos-Area Resident',
        text: 'A customer near the North Valley\'s agricultural land needed regular exterior maintenance to keep dust from bonding to paint.',
        quote: 'They always get the wheel wells spotless, which is where all our dust seems to collect.',
      },
      {
        title: 'A Large Family Vehicle',
        text: 'A North Valley family needed a deep interior shampoo after a summer of outdoor activities and pets.',
        quote: 'It genuinely smelled brand new afterward.',
      },
      {
        title: 'Seasonal Maintenance Program',
        text: 'A North Valley customer set up a recurring schedule timed around planting and harvest season dust.',
        quote: 'Having a schedule that adjusts for the season has kept the car looking great year-round.',
      },
    ],
    whatSetsUsApart: 'We tailor our exterior process for the North Valley\'s unpaved roads and agricultural dust rather than applying a one-size-fits-all city wash.',
    process: DEFAULT_PROCESS,
    founderText: FOUNDER_TEXT,
    recommendedServiceSlugs: ['exterior-detailing', 'interior-detailing'],
    nearbyAreaSlugs: ['corrales', 'los-ranchos', 'albuquerque'],
    faqs: [
      { question: 'Do you serve properties near Los Poblanos and the acequias?', answer: 'Yes, we regularly service the North Valley including properties near agricultural land and irrigation ditches.' },
      { question: 'How do you handle heavier dust here?', answer: 'We adjust our wash process, including extra rinse steps, to safely remove heavier dust without scratching.' },
      { question: 'Can you work on a longer or unpaved driveway?', answer: 'Yes, our self-contained van works well on unpaved and gravel driveways.' },
      { question: 'What package do you recommend for North Valley properties?', answer: 'Many customers start with Gold Standard and add ceramic coating given the seasonal dust exposure.' },
    ],
  },
  {
    name: 'Tanoan',
    slug: 'tanoan',
    heroTitle: 'Mobile Auto Detailing in Tanoan',
    heroSubtitle: 'HOA-friendly, self-contained mobile detailing for the Tanoan community.',
    seoTitle: 'Mobile Auto Detailing Tanoan Albuquerque | Albuquerque Detailing Pros',
    seoDescription:
      'Mobile auto detailing for the Tanoan community in Albuquerque. HOA-compliant, self-contained service at your home.',
    environment:
      "Tanoan's established, tree-lined streets see less dust than outer neighborhoods but still face intense UV exposure on daily drivers and weekend vehicles alike.",
    neighborhoodGuide: [
      'Tanoan is an established, gated golf course community in Northeast Albuquerque built around the Tanoan Country Club, known for large custom homes, mature landscaping, and strict HOA architectural and maintenance guidelines. Those same HOA rules typically restrict washing vehicles with a hose at home, which is one of the most common reasons Tanoan residents look for a mobile detailing option in the first place.',
      'Because the neighborhood is more established with mature trees and well-maintained streets, daily dust exposure is generally lower than in newer West Side or Rio Rancho developments. The bigger factor for Tanoan vehicles tends to be the number and value of vehicles per household — multi-car garages with weekend, enthusiast, or collector vehicles that sit for days between drives, which shifts the detailing priority toward long-term protection rather than just dust removal.',
    ],
    vehicleChallenges: [
      {
        title: 'HOA Restrictions on At-Home Washing',
        description:
          "Tanoan's community guidelines commonly prohibit hose-and-bucket washing in driveways, which is exactly the gap a self-contained mobile service is built to fill without violating community rules.",
      },
      {
        title: 'Extended Storage Between Drives',
        description:
          'Weekend and collector vehicles that sit in a garage for days or weeks still accumulate dust and benefit from protection products designed for infrequent use rather than a daily-driver maintenance schedule.',
      },
      {
        title: 'Higher Expectations for Paint Correction',
        description:
          'Enthusiast and luxury vehicles in Tanoan often warrant more careful, multi-stage paint correction than a standard daily driver, since owners are more likely to notice and care about fine swirl marks.',
      },
      {
        title: 'Golf Course Irrigation Overspray',
        description:
          'Homes along the Tanoan Country Club fairways sit close enough to the course\'s irrigation and fertilizer program that overspray and fine turf debris can drift onto vehicles parked nearest the greens, leaving a residue that is easy to mistake for ordinary dust but behaves differently when it dries.',
      },
    ],
    maintenanceTips: [
      'Check your HOA guidelines on vehicle washing and parking before scheduling any at-home service — our self-contained setup is designed to work within those restrictions.',
      'For vehicles driven only occasionally, ceramic coating is especially valuable since it protects the finish through long idle periods without needing regular maintenance washing.',
      'If you have multiple vehicles, consider a rotating monthly schedule so the whole garage gets attention without needing one marathon appointment.',
      'Ask about paint depth measurement before any correction work on a higher-value vehicle — it is a quick step that protects the clear coat from being thinned unnecessarily.',
    ],
    whyUs: [
      'Tanoan\'s HOA guidelines restrict at-home vehicle washing — our self-contained vans bring their own water and power, keeping service fully compliant.',
      'We regularly service enthusiast and luxury vehicles in the Tanoan area and take extra care with paint correction and ceramic coating on higher-end finishes.',
    ],
    clientStories: [
      {
        title: 'A Weekend Sports Car',
        text: 'A Tanoan customer with a weekend-only sports car wanted ceramic coating to keep it protected between infrequent drives.',
        quote: 'It sits most of the week, so the ceramic coating keeping dust and UV off has been perfect.',
      },
      {
        title: 'HOA-Compliant Regular Service',
        text: 'A Tanoan resident needed a washing solution that complied with community guidelines against hose washing at home.',
        quote: 'Didn\'t realize a mobile detailer could solve our HOA rule until we found them.',
      },
      {
        title: 'A Full Fleet of Family Vehicles',
        text: 'A Tanoan family with three vehicles set up a recurring schedule to rotate through all of them monthly.',
        quote: 'Scheduling all three together each month has been seamless.',
      },
    ],
    whatSetsUsApart: 'Our self-contained equipment keeps us HOA-compliant in communities like Tanoan, and we bring extra care to higher-end and enthusiast vehicles.',
    process: DEFAULT_PROCESS,
    founderText: FOUNDER_TEXT,
    recommendedServiceSlugs: ['ceramic-coating', 'paint-correction'],
    nearbyAreaSlugs: ['albuquerque', 'sandia-heights'],
    faqs: [
      { question: 'Is your service compliant with Tanoan HOA rules?', answer: 'Yes, our self-contained vans do not use your home water or power, keeping us compliant with most HOA restrictions on at-home washing.' },
      { question: 'Do you work on luxury or enthusiast vehicles?', answer: 'Yes, we regularly detail higher-end vehicles and take extra care with paint correction and coating application.' },
      { question: 'Can you service multiple vehicles in one visit?', answer: 'Yes, many Tanoan households book multiple vehicles in a single appointment window.' },
      { question: 'How often should a weekend-only vehicle be detailed?', answer: 'Every 3-4 months is typical for vehicles driven infrequently, with ceramic coating to protect it between uses.' },
    ],
  },
  {
    name: 'Paradise Hills',
    slug: 'paradise-hills',
    heroTitle: 'Mobile Auto Detailing in Paradise Hills',
    heroSubtitle: 'Convenient mobile detailing for the Paradise Hills neighborhood of Albuquerque.',
    seoTitle: 'Mobile Auto Detailing Paradise Hills Albuquerque | Albuquerque Detailing Pros',
    seoDescription:
      'Mobile car detailing serving Paradise Hills in Albuquerque, NM. Full interior and exterior detailing at your home or workplace.',
    environment:
      "Paradise Hills sits on the West Side mesa with significant wind and sun exposure, common causes of paint fading and dust accumulation on outdoor-parked vehicles.",
    neighborhoodGuide: [
      "Paradise Hills sits on Albuquerque's West Side mesa, across the Rio Grande from the older, established parts of the city. Like much of the West Side, it saw major residential development from the 1980s through the 2000s, which means less mature tree canopy than East Side neighborhoods of a similar age — and noticeably more direct sun and wind hitting parked vehicles as a result.",
      "The West Mesa's elevation and open terrain mean less wind-blocking than in the sheltered Rio Grande valley, so dust from the surrounding desert and nearby development travels further and settles faster on anything parked outside. Many Paradise Hills homes also have driveway-only parking rather than covered garages, which compounds the sun exposure issue for daily drivers.",
    ],
    vehicleChallenges: [
      {
        title: 'Minimal Shade Coverage',
        description:
          'Younger trees throughout the neighborhood mean most vehicles get full sun exposure for most of the day, accelerating both exterior fading and interior UV damage compared to older, shadier parts of the metro.',
      },
      {
        title: 'Open Mesa Wind and Dust',
        description:
          "The lack of windbreaks common in a valley setting means dust travels further and settles more consistently on West Side vehicles, even on days when the wind doesn't feel especially strong at ground level.",
      },
      {
        title: 'Uncovered Daily Parking',
        description:
          "Without a garage or carport, a daily driver in Paradise Hills accumulates the equivalent of a much older vehicle's worth of UV exposure within just a few years.",
      },
      {
        title: 'Volcanic Escarpment Dust',
        description:
          "Paradise Hills sits close to the basalt escarpment near Petroglyph National Monument, and wind off that volcanic rock field carries a finer, darker dust than typical valley sediment. It shows up more visibly on light-colored paint and tends to be more abrasive if wiped away dry rather than rinsed.",
      },
    ],
    maintenanceTips: [
      'If your vehicle sits in an uncovered driveway, a reflective windshield sunshade used every day — not just in summer — makes a measurable difference in dash and seat longevity.',
      'Lean toward the shorter end of the recommended detailing interval (every 6-8 weeks) given the higher dust and sun exposure typical of West Side properties.',
      'Ceramic coating is one of the highest-value upgrades for uncovered West Side vehicles specifically because of how much UV and dust exposure it offsets.',
      'Wash in the early morning or evening rather than midday — West Side heat and sun combine to evaporate water (and set hard water spots) faster than in shadier parts of the city.',
    ],
    whyUs: [
      "West Side mesa winds carry more dust than sheltered valley neighborhoods, and we adjust our wash process to safely handle that heavier buildup.",
      'Many Paradise Hills homes lack covered parking, making UV protection like ceramic coating especially valuable here.',
    ],
    clientStories: [
      {
        title: 'A Driveway Without Cover',
        text: 'A Paradise Hills customer with no garage or carport wanted long-term UV protection for their daily driver.',
        quote: 'The ceramic coating has kept the paint looking new despite parking outside every day.',
      },
      {
        title: 'A Work Truck Fleet',
        text: 'A small contracting business based in Paradise Hills set up recurring exterior washing for its work trucks.',
        quote: 'Keeps our trucks looking professional without anyone having to leave the job site.',
      },
      {
        title: 'Mesa Wind Dust Buildup',
        text: 'A resident dealing with frequent dust from mesa winds switched to a shorter maintenance wash interval.',
        quote: 'Between visits the car barely collects dust anymore.',
      },
    ],
    whatSetsUsApart: 'We account for the West Side mesa\'s wind and sun exposure with an adjusted wash process and a strong recommendation for UV-protective coatings.',
    process: DEFAULT_PROCESS,
    founderText: FOUNDER_TEXT,
    recommendedServiceSlugs: ['ceramic-coating', 'headlight-restoration'],
    nearbyAreaSlugs: ['albuquerque', 'rio-rancho'],
    faqs: [
      { question: 'Do you serve the entire Paradise Hills area?', answer: 'Yes, we cover all of Paradise Hills and the surrounding West Side.' },
      { question: 'Is ceramic coating especially useful here?', answer: 'Yes, given how many homes in the area lack covered parking, ceramic coating provides valuable UV and dust protection.' },
      { question: 'Do you service work trucks and small business fleets?', answer: 'Yes, we offer recurring fleet programs for small businesses based in Paradise Hills and the West Side.' },
      { question: 'How often should I book given the mesa wind?', answer: 'We recommend every 6-8 weeks for vehicles regularly exposed to mesa wind and dust.' },
    ],
  },
  {
    name: 'Los Ranchos',
    slug: 'los-ranchos',
    heroTitle: 'Mobile Auto Detailing in Los Ranchos de Albuquerque',
    heroSubtitle: 'Detailing tailored to the rural, tree-lined character of Los Ranchos.',
    seoTitle: 'Mobile Auto Detailing Los Ranchos Albuquerque | Albuquerque Detailing Pros',
    seoDescription:
      'Mobile auto detailing serving Los Ranchos de Albuquerque. Interior and exterior detailing built for the area\'s rural roads and agricultural surroundings.',
    environment:
      "Los Ranchos' quiet, rural streets and proximity to farmland mean seasonal dust and occasional mud, similar to nearby Corrales and the North Valley.",
    neighborhoodGuide: [
      'Los Ranchos de Albuquerque is a small, incorporated village within the North Valley that has intentionally preserved its rural, agricultural character through its own zoning rules — distinct from the city of Albuquerque that surrounds it. Large lots, working farms, and tree-lined streets along Rio Grande Boulevard and Fourth Street give it a quieter, more rural feel than almost anywhere else this close to the urban core.',
      'That agricultural zoning means acequias, dirt driveways, and larger properties are common, similar to Corrales but closer to the city. Mature cottonwoods along the river corridor provide meaningful shade in parts of the village, but properties set back from the tree line still get significant sun and seasonal farmland dust.',
    ],
    vehicleChallenges: [
      {
        title: 'Preserved Rural Zoning Means Unpaved Access',
        description:
          "Many Los Ranchos properties maintain unpaved driveways or access roads as part of the village's rural character, meaning regular dust exposure on every trip in and out.",
      },
      {
        title: 'Seasonal Farm Dust',
        description:
          'Like the broader North Valley, nearby agricultural activity creates dust spikes tied to planting and harvest timing rather than a flat year-round level.',
      },
      {
        title: 'Mixed Shade Coverage',
        description:
          'Properties along the mature tree corridor fare better against UV fading than those on more open stretches of the village, so recommendations vary more by specific address here than in denser neighborhoods.',
      },
      {
        title: 'Cottonwood Cotton Buildup',
        description:
          "Female cottonwoods along the river corridor release dense drifts of cotton-like seed fluff in late spring. It is lighter than pollen but mats into grille openings, mirror housings, and cabin air intakes, and it holds moisture against paint long after a rain has passed.",
      },
    ],
    maintenanceTips: [
      'If your property has an unpaved driveway, treat it like Corrales for scheduling purposes — every 6-8 weeks rather than the standard 8-12.',
      'Take advantage of mature shade trees where available; parking under cottonwood cover meaningfully slows UV-related fading.',
      'Rinse lower panels after any acequia-related mud exposure during the irrigation season.',
      'Multi-vehicle rural properties benefit from a rotating monthly schedule rather than trying to fit every vehicle into a single visit.',
    ],
    whyUs: [
      'We regularly service the Los Ranchos community and understand its mix of paved streets and rural, agricultural surroundings.',
      'Larger properties are common here, and our self-contained van comfortably handles long driveways and multiple vehicles per visit.',
    ],
    clientStories: [
      {
        title: 'A Multi-Vehicle Rural Property',
        text: 'A Los Ranchos property with several vehicles set up a rotating monthly detailing schedule.',
        quote: 'Having them handle all our vehicles on one schedule has simplified things a lot.',
      },
      {
        title: 'Seasonal Farmland Dust',
        text: 'A resident near agricultural land needed more frequent exterior washing during dry, windy months.',
        quote: 'They adjusted our schedule for the dustier months without us even having to ask.',
      },
      {
        title: 'A Family Truck Restoration',
        text: 'A Los Ranchos customer wanted paint correction and ceramic coating on an older family truck.',
        quote: 'Didn\'t expect it to look this good again — really impressed with the correction work.',
      },
    ],
    whatSetsUsApart: 'We bring the same rural-road, agricultural-dust expertise here that we use in Corrales and the North Valley, with flexible scheduling for larger properties.',
    process: DEFAULT_PROCESS,
    founderText: FOUNDER_TEXT,
    recommendedServiceSlugs: ['paint-correction', 'exterior-detailing'],
    nearbyAreaSlugs: ['corrales', 'north-valley'],
    faqs: [
      { question: 'Do you serve Los Ranchos de Albuquerque?', answer: 'Yes, we regularly service the Los Ranchos community.' },
      { question: 'Can you handle multiple vehicles on a large property?', answer: 'Yes, we routinely service multiple vehicles in a single visit for larger properties.' },
      { question: 'How does seasonal dust affect scheduling?', answer: 'We can adjust your recurring schedule for drier, dustier months common in the area.' },
      { question: 'Do you offer paint correction for older vehicles?', answer: 'Yes, paint correction and ceramic coating are popular for restoring the look of older, well-loved vehicles.' },
    ],
  },
  {
    name: 'Sandia Heights',
    slug: 'sandia-heights',
    heroTitle: 'Mobile Auto Detailing in Sandia Heights',
    heroSubtitle: 'Foothills detailing built for elevation, sun, and mountain dust.',
    seoTitle: 'Mobile Auto Detailing Sandia Heights Albuquerque | Albuquerque Detailing Pros',
    seoDescription:
      'Mobile car detailing serving Sandia Heights in the Albuquerque foothills. Full interior and exterior detailing at your home.',
    environment:
      "Sandia Heights sits at the base of the Sandia Mountains at a higher elevation, meaning even more intense UV exposure and mountain-blown dust than the valley floor below.",
    neighborhoodGuide: [
      'Sandia Heights sits in the foothills at the base of the Sandia Mountains in far Northeast Albuquerque, at a noticeably higher elevation than the valley floor below — parts of the neighborhood approach 6,500 feet. That added elevation means even more intense UV exposure than the rest of the metro, since UV intensity increases measurably with every few thousand feet of elevation gain.',
      "The terrain here is steeper and more exposed than valley neighborhoods, with high-desert vegetation like piñon and juniper rather than the cottonwoods along the river. Mountain-driven wind patterns can kick up dust and debris that doesn't affect lower-elevation parts of the city the same way, and winter can bring occasional snow and freezing temperatures that are rare or brief elsewhere in Albuquerque.",
    ],
    vehicleChallenges: [
      {
        title: 'Elevation-Intensified UV Exposure',
        description:
          'At this elevation, interior and exterior UV damage accumulates faster than almost anywhere else in the metro, making UV-protectant treatment more of a necessity than an upsell.',
      },
      {
        title: 'Mountain Wind and Debris',
        description:
          'Foothills wind patterns can carry more dust and occasional plant debris than valley locations, especially on days when the rest of the city feels calm.',
      },
      {
        title: 'Occasional Winter Weather',
        description:
          'Sandia Heights sees more frequent light snow and freezing temperatures than lower parts of Albuquerque, which means road treatment chemicals and cold-weather paint care matter more here than in most of the metro.',
      },
      {
        title: 'Piñon Sap Drip',
        description:
          'Vehicles parked under the piñon and juniper common throughout the foothills pick up sap droplets that harden into a sticky, amber residue. Left on the clear coat, it is far more stubborn than tree pollen or dust and can pull at the finish if scraped off instead of properly softened and lifted.',
      },
    ],
    maintenanceTips: [
      'Prioritize UV-protectant interior conditioning here more than almost anywhere else in the metro — the elevation genuinely changes the math on how fast dash and leather fade.',
      'After any winter snow or ice event, rinse the undercarriage and wheel wells to clear road treatment chemicals before they sit against the clear coat and metal components.',
      'Steep driveways are no obstacle for a mobile appointment, but let us know in advance if access is particularly steep or narrow so we can plan accordingly.',
      'Ceramic coating pays off faster here than in valley locations given the combination of elevation UV and mountain wind exposure.',
    ],
    whyUs: [
      'Higher elevation means stronger UV exposure — we recommend UV-protectant interior treatments and ceramic coating more strongly for Sandia Heights vehicles than valley locations.',
      'Steep driveways and foothill terrain are no obstacle for our self-contained mobile setup.',
    ],
    clientStories: [
      {
        title: 'A Foothills Home With No Garage',
        text: 'A Sandia Heights customer parking outdoors year-round wanted maximum UV protection for their vehicle.',
        quote: 'The interior UV treatment has made a real difference — no more fading on the dash.',
      },
      {
        title: 'Mountain Dust and Wind',
        text: 'A resident dealing with wind-blown dust off the mountain needed more frequent exterior maintenance washing.',
        quote: 'They know exactly why our cars get dusty faster up here.',
      },
      {
        title: 'A Steep Driveway, No Problem',
        text: 'A customer with a steep foothills driveway wasn\'t sure a mobile service could work there.',
        quote: 'They handled our driveway without any issue at all.',
      },
    ],
    whatSetsUsApart: 'We factor in the added elevation and UV intensity of the foothills, recommending stronger protection than we would for valley-floor vehicles.',
    process: DEFAULT_PROCESS,
    founderText: FOUNDER_TEXT,
    recommendedServiceSlugs: ['ceramic-coating', 'interior-detailing'],
    nearbyAreaSlugs: ['tanoan', 'albuquerque'],
    faqs: [
      { question: 'Do you service the Sandia Heights foothills area?', answer: 'Yes, including steep driveways and foothill terrain.' },
      { question: 'Is UV protection more important at this elevation?', answer: 'Yes, higher elevation means more intense UV exposure, so we recommend stronger interior UV treatment and ceramic coating here.' },
      { question: 'Can your van handle a steep driveway?', answer: 'Yes, our self-contained van and equipment work well on steep or uneven foothill driveways.' },
      { question: 'How often should I book given the mountain dust?', answer: 'Every 6-8 weeks is typical for vehicles exposed to regular mountain wind and dust.' },
    ],
  },
];
