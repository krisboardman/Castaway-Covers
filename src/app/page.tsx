import Image from "next/image";
import Link from "next/link";
import { generateMetadata as generateMeta } from "@/lib/metadata";
import { getOrganizationSchema } from "@/lib/structured-data";
import HeroCarousel from "@/components/HeroCarousel";
import StormVideo from "@/components/StormVideo";
import CastawayVideo from "@/components/CastawayVideo";
import ColorShowcase from "@/components/ColorShowcase";
import MeasurementCTA from "@/components/MeasurementCTA";
import ServiceSteps from "@/components/ServiceSteps";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import Testimonials from "@/components/Testimonials";
import { PRICE_GUIDE } from "@/config/pricing";

export const metadata = generateMeta('home');

export default function Home() {
  const organizationSchema = getOrganizationSchema();
  
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      {/* Hero Section with 3-Panel Story */}
      <section className="relative pt-4 pb-3 px-4 bg-gradient-to-b from-white to-[#FAF5ED]/30">
        <div className="max-w-7xl mx-auto">
          {/* Hero Text */}
          <div className="text-center mb-4">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
              Finally, Covers You&apos;ll Actually Use
            </h1>
            <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
              From lounge chairs to tables — custom-fitted covers you can toss on and off in seconds, every day.
            </p>
          </div>

          {/* Hero Carousel - Auto-playing image slideshow */}
          <HeroCarousel />

          {/* CTA Button */}
          <div className="text-center">
            <Link 
              href="/design" 
              className="inline-block bg-[#2C8B80] hover:bg-[#1F6259] text-white font-semibold px-7 py-3 rounded-full transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Design My Cover
            </Link>
            <p className="mt-3 text-sm text-gray-600">{PRICE_GUIDE}</p>
          </div>
        </div>
      </section>

      {/* Our services: measure, design, build, install */}
      <ServiceSteps />

      {/* In-Home Measurement Service CTA */}
      <section className="py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <MeasurementCTA />
        </div>
      </section>

      {/* Product Gallery Section */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Tailored Protection for Everyday Outdoor Living
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Custom-made covers, built for real life.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <Image
                src="/images/gallery/castaway-covers-blue-vinyl-chair-cover-porch-teak-side-table.webp"
                alt="Blue marine vinyl chair cover on a porch, custom made by Castaway Covers"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <Image
                src="/images/gallery/castaway-covers-blue-vinyl-table-cover-deck-railing.webp"
                alt="Blue Castaway Covers marine vinyl table cover on a deck beside a round side table"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <Image
                src="/images/gallery/castaway-covers-red-vinyl-bar-table-cover-patio.webp"
                alt="Red Castaway Covers marine vinyl bar table cover on a patio"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <Image
                src="/images/gallery/castaway-covers-slate-blue-vinyl-chaise-lounge-cover-bamboo-backdrop.webp"
                alt="Slate blue Castaway Covers chaise lounge cover on a paver patio"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <Image
                src="/images/gallery/castaway-covers-marine-vinyl-color-swatches.webp"
                alt="Castaway Covers marine vinyl color swatches, nine colors available"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <Image
                src="/images/gallery/castaway-covers-navy-blue-vinyl-sofa-and-chair-covers-pergola.webp"
                alt="Navy blue Castaway Covers sofa and chair covers under a pergola"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <Image
                src="/images/gallery/castaway-covers-gray-vinyl-patio-chair-covers-umbrella-deck.webp"
                alt="Gray Castaway Covers patio chair covers on a deck under an umbrella"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <Image
                src="/images/gallery/castaway-covers-tan-vinyl-grill-cover-deck.webp"
                alt="Tan Castaway Covers marine vinyl grill cover on a deck in Monmouth County, NJ"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <Image
                src="/images/gallery/castaway-covers-gray-vinyl-chair-cover-bungee-straps-deck.webp"
                alt="Gray Castaway Covers chair cover with built-in bungee straps on a deck"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="text-center mt-8">
            <Link
              href="/gallery"
              className="inline-block border border-[#2C8B80] text-[#2C8B80] hover:bg-[#2C8B80]/10 font-semibold px-6 py-3 rounded-full transition-colors"
            >
              See the full photo gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Local service area: Monmouth County, NJ */}
      <ServiceAreaSection />

      {/* Customer testimonials */}
      <Testimonials />

      {/* Why We're Different Section */}
      <section className="pt-6 pb-8 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              These Covers are Totally Different
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We've obsessed over every detail to create covers you'll actually want to use.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Castaway Video */}
            <div className="group border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer bg-white/95 backdrop-blur-sm">
              <div className="aspect-[4/3] relative overflow-hidden">
                <CastawayVideo />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg mb-2 text-gray-900">See Them in Action</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Watch how our covers protect your outdoor furniture</p>
              </div>
            </div>

            {/* Quality Hardware */}
            <div className="group border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer bg-white/95 backdrop-blur-sm">
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src="/images/homepage-features/castaway-covers-brass-grommet-and-snap-detail.webp"
                  alt="Brass grommet and snap on a Castaway Covers marine vinyl cover"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg mb-2 text-gray-900">Premium Hardware Built to Last</h3>
                <p className="text-sm text-gray-600 leading-relaxed">We don't cut corners on components. Every cover features heavy-duty snaps, reinforced grommets, and durable bungee cords designed to withstand years of daily use and harsh weather.</p>
              </div>
            </div>

            {/* Waterproof & Protected */}
            <div className="group border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer bg-white/95 backdrop-blur-sm">
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src="/images/homepage-features/castaway-covers-blue-vinyl-water-beading-detail.webp"
                  alt="Water beading on blue Castaway Covers waterproof marine vinyl"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover object-[75%_center] group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg mb-2 text-gray-900">Waterproof Material & UV Protected</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Made from 100% waterproof marine-grade vinyl that resists rain, sun, and mildew. Keeps furniture protected season after season.</p>
              </div>
            </div>

            {/* Weather Proof */}
            <div className="group border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer bg-white/95 backdrop-blur-sm">
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src="/images/homepage-features/castaway-covers-charcoal-vinyl-wicker-chair-cover-bungee-edge.webp"
                  alt="Charcoal Castaway Covers vinyl chair cover with scalloped bungee edge over a wicker chair"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg mb-2 text-gray-900">Storm-Secure Bungees</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Built-in bungees stay attached and tuck away when not needed. Deploy them for high winds—your cover stays put.</p>
              </div>
            </div>

            {/* Storm Video - temporarily hidden, swap in new video later
            <div className="group border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer bg-white/95 backdrop-blur-sm">
              <div className="aspect-[4/3] relative overflow-hidden">
                <StormVideo />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg mb-2 text-gray-900">Tested in Real Storms</h3>
                <p className="text-sm text-gray-600 leading-relaxed">See how our covers work in a Nor'Easter</p>
              </div>
            </div>
            */}
          </div>
        </div>
      </section>

    </div>
  );
}
