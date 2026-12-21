import { ArrowRight, MapPin } from 'lucide-react'

export default function OurLocationSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f8e7d6] py-8 sm:py-10">
      {/* Background Silk & Floral Artwork */}
      <img
        src="/images/map.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-5 rounded-[20px] border border-[#e9cfb6] bg-[#fffaf4]/94 p-3 shadow-[0_10px_30px_rgba(94,7,16,0.08)] backdrop-blur-xs sm:gap-6 lg:w-[82%] lg:grid-cols-12 lg:bg-[#fffaf4]/85 lg:p-3.5">
          {/* Left: Embedded Google Map */}
          <div className="overflow-hidden rounded-[14px] border border-[#ead9c7] bg-[#f4ece3] lg:col-span-7">
            <iframe
              title="Outline Belle Location - Lucknow"
              src="https://maps.google.com/maps?q=Lucknow%2C%20Uttar%20Pradesh%20226001&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-[200px] w-full border-0 sm:h-[220px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Right: Our Location Details */}
          <div className="px-2 py-2 lg:col-span-5 lg:px-4">
            <h2
              className="text-[36px] leading-none text-[#5e0710] sm:text-[42px]"
              style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
            >
              Our Location
            </h2>

            <p className="mt-1.5 text-[13.5px] font-medium text-[#3f1417]">
              Visit us at our office for a personalized experience.
            </p>

            <p className="mt-2.5 flex items-center gap-1.5 text-[13px] font-semibold text-[#4c0c12]">
              <MapPin className="h-4 w-4 shrink-0 text-[#680912]" strokeWidth={2.2} />
              <span>123 Beauty Street, Lucknow, UP - 226001</span>
            </p>

            <div className="mt-4">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Lucknow%2C+UP+226001"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#680912] bg-[#fffaf4] px-5 py-2 text-[13px] font-semibold text-[#4c0c12] shadow-2xs transition hover:bg-[#680912] hover:text-white"
              >
                <span>View on Google Maps</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
