import { Headset, RotateCcw, ShieldCheck, Truck } from 'lucide-react'

function FaceEmblemIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className="h-7 w-7 text-[#5e0710]"
      aria-hidden="true"
    >
      <path
        d="M18 4.5c-4.9 0-8.6 3.7-8.6 8.8 0 3.7 1.4 7.1 3.7 9.6 1.4 1.5 3.1 2.5 4.9 2.5s3.5-1 4.9-2.5c2.3-2.5 3.7-5.9 3.7-9.6 0-5.1-3.7-8.8-8.6-8.8Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 11.5c1.1-1.3 2.8-2 4.5-2s3.4.7 4.5 2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M14.3 15.2c.6-.5 1.4-.5 2 0M19.7 15.2c.6-.5 1.4-.5 2 0"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M16.2 20.3c.5.4 1.1.6 1.8.6s1.3-.2 1.8-.6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M11 8.5c-1.8 1.5-2.6 4.2-2.2 6.8M25 8.5c1.8 1.5 2.6 4.2 2.2 6.8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M13.5 26.8c1.4 1 2.9 1.5 4.5 1.5s3.1-.5 4.5-1.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function TrustItem({ icon: Icon, title, subtitle, showDivider }) {
  return (
    <div className="relative flex flex-col items-center justify-center px-4 py-5 text-center sm:py-6">
      <div className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fdeee3_0%,#f7d6c1_75%,#f2c7ad_100%)] shadow-[inset_0_1px_2px_rgba(255,255,255,0.85),0_3px_10px_rgba(94,7,16,0.06)]">
        <Icon className="h-5 w-5 text-[#5e0710]" strokeWidth={1.9} />
      </div>
      <h3 className="font-serif text-[15px] font-bold tracking-tight text-[#4c0c12] sm:text-[16px]">
        {title}
      </h3>
      <p className="mt-0.5 text-[12px] font-medium text-[#6f4b4d] sm:text-[12.5px]">
        {subtitle}
      </p>
      {showDivider && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/2 hidden h-14 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-[#dcc3af] to-transparent lg:block"
        />
      )}
    </div>
  )
}

export default function TrustStrip() {
  return (
    <section className="w-full bg-[#fdf6ef] py-7 sm:py-9">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[26px] border border-[#efe2d4] bg-gradient-to-b from-[#fffbf7] to-[#fdf3ea] shadow-[0_8px_28px_rgba(94,7,16,0.05)]">
          <div className="grid grid-cols-1 items-stretch sm:grid-cols-2 lg:grid-cols-5">
            <TrustItem
              icon={Truck}
              title="Free Shipping"
              subtitle="On Orders Above ₹999"
              showDivider
            />
            <TrustItem
              icon={ShieldCheck}
              title="Secure Payments"
              subtitle="100% Secure & Safe"
              showDivider={false}
            />

            {/* Center Brand Highlight */}
            <div className="relative flex items-center justify-center px-3 py-2 sm:col-span-2 lg:col-span-1 lg:px-1 lg:py-0">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-[40px] bg-[radial-gradient(ellipse_at_center,#fceddf_0%,#f6d6c0_70%,#f0c5ab_100%)] px-5 py-5 text-center shadow-[inset_0_1px_4px_rgba(255,255,255,0.75)] lg:rounded-[52px] lg:py-6">
                <FaceEmblemIcon />
                <h3 className="mt-1 font-serif text-[21px] font-semibold leading-tight tracking-tight text-[#4c0c12] sm:text-[22px]">
                  Beauty, Redefined
                </h3>
                <p className="mt-1 text-[13px] font-medium text-[#5e2226]">
                  With Outline Belle
                </p>
              </div>
            </div>

            <TrustItem
              icon={RotateCcw}
              title="Easy Returns"
              subtitle="Within 7 Days"
              showDivider
            />
            <TrustItem
              icon={Headset}
              title="24/7 Support"
              subtitle="We're Here to Help"
              showDivider={false}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
