import Image from "next/image";
import Link from "next/link";
import { generateMetadata as generateMeta } from "@/lib/metadata";
import { getGallerySchema } from "@/lib/structured-data";
import { GALLERY_SECTIONS } from "@/config/gallery";

export const metadata = generateMeta('gallery');

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getGallerySchema()) }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Photo Gallery: Custom Outdoor Furniture Covers
          </h1>
          <p className="text-lg text-gray-700 mb-10">
            Finished Castaway Covers, cut and sewn from marine-grade vinyl in Rumson, NJ. Every cover is
            made to fit the furniture, bar or grill underneath it.
          </p>

          {GALLERY_SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">{section.title}</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {section.photos.map((photo) => (
                  <li key={photo.src}>
                    <figure className="rounded-lg overflow-hidden border border-gray-200 bg-white">
                      <div className="relative aspect-[4/3] bg-gray-100">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover"
                          loading="lazy"
                        />
                      </div>
                      <figcaption className="px-3 py-2 text-sm text-gray-700">{photo.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">Want one like these?</h2>
            <p className="text-gray-700 mb-4">
              We serve Monmouth County, NJ. Call or text{' '}
              <a href="tel:+17326390162" className="text-blue-600 hover:text-blue-800 underline">732-639-0162</a>{' '}
              or schedule a measure and quote.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/measurement-service"
                className="inline-block bg-[#2C8B80] hover:bg-[#1F6259] text-white font-semibold px-6 py-3 rounded-full transition-colors"
              >
                Schedule a Measure &amp; Quote
              </Link>
              <Link
                href="/service-area"
                className="inline-block border border-[#2C8B80] text-[#2C8B80] hover:bg-[#2C8B80]/10 font-semibold px-6 py-3 rounded-full transition-colors"
              >
                See Our Service Area
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
