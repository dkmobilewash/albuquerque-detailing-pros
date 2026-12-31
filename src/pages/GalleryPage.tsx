import SEO from '../components/SEO';
import { optimizeImageUrl } from '../utils/imageOptimization';

interface GalleryItem {
  id: string;
  label: string;
  seed: string;
  src?: string;
  /** 'contain' for before/after collages where cropping would hide half the image. */
  fit?: 'cover' | 'contain';
}

const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'exterior-1', label: 'Full Exterior Detail', seed: 'adp-exterior-1', src: '/images/amg-gle-exterior-black.webp' },
  { id: 'interior-1', label: 'Interior Deep Clean', seed: 'adp-interior-1', src: '/images/amg-gle-interior-clean.webp' },
  { id: 'ceramic-1', label: 'Ceramic Coating Finish', seed: 'adp-ceramic-1', src: '/images/amg-gle-exterior-gray.webp' },
  { id: 'mobile-1', label: 'Mobile Detailing On-Site', seed: 'adp-mobile-1', src: '/images/bmw-7-series-exterior-wash.webp' },
  { id: 'interior-2', label: 'Leather Conditioning', seed: 'adp-interior-2', src: '/images/amg-gle-interior-conditioning.webp' },
  { id: 'paint-1', label: 'Paint Correction Result', seed: 'adp-paint-1', src: '/images/cadillac-escalade-v-exterior-black.webp' },
  { id: 'exterior-2', label: 'Showroom-Ready Finish', seed: 'adp-exterior-2', src: '/images/bmw-4-series-exterior-black.webp' },
  { id: 'exterior-3', label: 'Full Detail Complete', seed: 'adp-exterior-3', src: '/images/mercedes-gls-exterior-white.webp' },
  { id: 'mobile-2', label: 'Mobile Detailing on Location', seed: 'adp-mobile-2', src: '/images/lexus-lc-mobile-detailing-van.webp' },
  { id: 'exterior-4', label: 'Fresh Off the Wash', seed: 'adp-exterior-4', src: '/images/bmw-sedan-exterior-gray.webp' },
  { id: 'exterior-5', label: 'Off-Road Vehicle Detail', seed: 'adp-exterior-5', src: '/images/jeep-wrangler-nighthawk-exterior.webp' },
  { id: 'ceramic-2', label: 'Ceramic Coating Finish', seed: 'adp-ceramic-2', src: '/images/range-rover-sport-exterior-white.webp' },
  { id: 'ceramic-3', label: 'Ceramic Coating Finish', seed: 'adp-ceramic-3', src: '/images/bmw-4-series-coupe-exterior-gray.webp' },
  { id: 'exterior-6', label: 'Enthusiast Vehicle Detail', seed: 'adp-exterior-6', src: '/images/porsche-911-exterior-black.webp' },
  { id: 'exterior-7', label: 'Full Exterior Detail', seed: 'adp-exterior-7', src: '/images/lexus-es-exterior-maroon.webp' },
  { id: 'wheel-1', label: 'Wheel & Tire Detail', seed: 'adp-wheel-1', src: '/images/wheel-tire-detail-closeup.webp' },
  { id: 'engine-1', label: 'Engine Bay Cleaning', seed: 'adp-engine-1', src: '/images/audi-engine-bay-detail.webp' },
  { id: 'headlight-1', label: 'Headlight Restoration: Before & After', seed: 'adp-headlight-1', src: '/images/headlight-restoration-before-after.webp', fit: 'contain' },
];

export default function GalleryPage() {
  return (
    <div className="pt-28 pb-20">
      <SEO
        title="Gallery"
        description="See before-and-after photos of our mobile auto detailing, ceramic coating, and paint correction work across the Albuquerque metro."
        keywords="car detailing photos Albuquerque, before after detailing gallery"
      />

      <section className="bg-black text-white py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Our Work</h1>
          <p className="text-gray-300">A look at recent details across Albuquerque and the metro.</p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <figure key={item.id} className="rounded-lg overflow-hidden border border-gray-200">
              <div className={item.fit === 'contain' ? 'bg-gray-100 h-72 flex items-center justify-center' : ''}>
                <img
                  src={item.src || optimizeImageUrl(`https://picsum.photos/seed/${item.seed}/800/600`, { width: 800, quality: 75 })}
                  alt={item.label}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className={item.fit === 'contain' ? 'w-full h-72 object-contain' : 'w-full h-56 object-cover'}
                />
              </div>
              <figcaption className="p-3 text-sm font-medium bg-white">{item.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
