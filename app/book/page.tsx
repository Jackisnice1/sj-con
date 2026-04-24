import BookingForm from "@/components/BookingForm";
import { site } from "@/lib/config";

export const metadata = {
  title: "Book a Call — SJ Construction",
  description:
    "Tell us about your project and we'll be in touch within one business day.",
};

export default function BookPage() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-container mx-auto container-px">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Intro */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="flex items-center gap-3 mb-8 text-sm text-stone-500">
                <span className="w-10 h-px bg-stone-400" />
                <span className="uppercase tracking-widest">Get Started</span>
              </div>
              <h1 className="font-display text-5xl md:text-6xl leading-[1.05] tracking-tight text-ink">
                Let's talk about your <span className="italic text-stone-500">project.</span>
              </h1>
              <p className="mt-8 text-stone-600 leading-relaxed">
                Share a few details and we'll follow up within one business
                day. Free consultations, no pressure.
              </p>

              <div className="mt-12 pt-12 border-t border-stone-200 space-y-6">
                <div>
                  <div className="text-xs uppercase tracking-widest text-stone-500 mb-2">
                    Prefer to call?
                  </div>
                  <a
                    href={site.phoneHref}
                    className="font-display text-3xl text-ink hover:text-stone-600 transition-colors"
                  >
                    {site.phone}
                  </a>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-stone-500 mb-2">
                    Or email directly
                  </div>
                  <a
                    href={site.emailHref}
                    className="text-lg text-ink hover:text-stone-600 transition-colors break-all"
                  >
                    {site.email}
                  </a>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-stone-500 mb-2">
                    Service area
                  </div>
                  <div className="text-lg text-ink">{site.address}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
