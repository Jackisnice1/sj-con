import Link from "next/link";
import Image from "next/image";
import { site, services, projects, stats, testimonials } from "@/lib/config";

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden">
        <div className="max-w-container mx-auto container-px pt-20 md:pt-32 pb-24 md:pb-40">
          <div className="grid lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7 fade-up">
              <div className="flex items-center gap-3 mb-8 text-sm text-stone-500">
                <span className="w-10 h-px bg-stone-400" />
                <span className="uppercase tracking-widest">
                  Est. 1999 · West Michigan
                </span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.02] tracking-tight text-ink">
                Built with care.
                <br />
                <span className="italic text-stone-500">Finished right.</span>
              </h1>
              <p className="mt-10 text-lg text-stone-600 max-w-xl leading-relaxed">
                {site.description}
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/book"
                  className="bg-ink text-white px-8 py-4 text-sm uppercase tracking-wider hover:bg-stone-700 transition-colors text-center"
                >
                  Book a Call
                </Link>
                <Link
                  href="#work"
                  className="border border-stone-300 text-ink px-8 py-4 text-sm uppercase tracking-wider hover:border-ink transition-colors text-center"
                >
                  See Our Work
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 fade-up-delay-2">
              <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
                <Image
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80"
                  alt="Construction craftsmanship"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ STATS BAR ============ */}
      <section className="border-y border-stone-200">
        <div className="max-w-container mx-auto container-px">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`py-10 md:py-14 ${
                  i < stats.length - 1 ? "md:border-r border-stone-200" : ""
                } ${i % 2 === 0 ? "border-r md:border-r" : ""} ${
                  i < 2 ? "border-b md:border-b-0" : ""
                }`}
              >
                <div className="font-display text-4xl md:text-5xl text-ink">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-stone-500 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section id="services" className="py-24 md:py-32">
        <div className="max-w-container mx-auto container-px">
          <div className="grid lg:grid-cols-12 gap-12 mb-16">
            <div className="lg:col-span-5">
              <span className="text-sm uppercase tracking-widest text-stone-500">
                What We Do
              </span>
              <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight text-ink">
                From blueprint to final walk-through.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 flex items-end">
              <p className="text-stone-600 leading-relaxed">
                We handle every phase in-house so you have one team, one
                schedule, and one person to call. Whether it's a single room or
                a new build, the standard is the same.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-stone-200">
            {services.map((service, i) => (
              <div
                key={service.title}
                className="bg-white p-8 md:p-12 hover:bg-stone-50 transition-colors group"
              >
                <div className="flex items-start gap-6">
                  <span className="font-display text-2xl text-stone-400 mt-1">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl text-ink mb-3">
                      {service.title}
                    </h3>
                    <p className="text-stone-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FEATURED WORK ============ */}
      <section id="work" className="py-24 md:py-32 bg-stone-50">
        <div className="max-w-container mx-auto container-px">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-sm uppercase tracking-widest text-stone-500">
                Selected Work
              </span>
              <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight text-ink">
                Recent projects.
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="text-sm uppercase tracking-wider text-ink hover:text-stone-600 transition-colors border-b border-ink pb-1 self-start md:self-end"
            >
              View all projects →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featured.map((project) => (
              <article key={project.slug} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-stone-200 mb-5">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-stone-500 mb-2">
                  <span>{project.category}</span>
                  <span>·</span>
                  <span>{project.location}</span>
                </div>
                <h3 className="font-display text-2xl text-ink">
                  {project.title}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section id="about" className="py-24 md:py-32">
        <div className="max-w-container mx-auto container-px">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                <Image
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80"
                  alt="Our team at work"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <span className="text-sm uppercase tracking-widest text-stone-500">
                About Us
              </span>
              <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight text-ink">
                A small team that takes pride in the details.
              </h2>
              <div className="mt-8 space-y-5 text-stone-600 leading-relaxed">
                <p>
                  {site.name} has been building and remodeling homes across
                  West Michigan for more than two decades. We keep our crews
                  tight, our subcontractors accountable, and our jobsites
                  clean.
                </p>
                <p>
                  Most of our work comes from referrals — because when a job's
                  done right, the clients send their friends.
                </p>
              </div>
              <Link
                href="/book"
                className="inline-block mt-10 text-sm uppercase tracking-wider text-ink border-b border-ink pb-1 hover:text-stone-600 transition-colors"
              >
                Start a conversation →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="py-24 md:py-32 bg-stone-50">
        <div className="max-w-container mx-auto container-px">
          <div className="max-w-3xl">
            <span className="text-sm uppercase tracking-widest text-stone-500">
              Client Feedback
            </span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight text-ink">
              Words from the people we've built for.
            </h2>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="bg-white p-8 border border-stone-200"
              >
                <div className="text-accent font-display text-4xl leading-none mb-4">
                  "
                </div>
                <blockquote className="text-stone-700 leading-relaxed">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 pt-6 border-t border-stone-200">
                  <div className="font-medium text-ink">{t.name}</div>
                  <div className="text-sm text-stone-500 mt-1">
                    {t.project}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="py-24 md:py-32">
        <div className="max-w-container mx-auto container-px">
          <div className="bg-ink text-white p-12 md:p-20 text-center">
            <h2 className="font-display text-4xl md:text-6xl leading-tight max-w-3xl mx-auto">
              Have a project in mind?
              <br />
              <span className="italic text-stone-400">Let's talk.</span>
            </h2>
            <p className="mt-6 text-stone-300 max-w-xl mx-auto leading-relaxed">
              Free consultations. We'll walk through your vision, timeline, and
              budget — no pressure, no pitch.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/book"
                className="bg-white text-ink px-8 py-4 text-sm uppercase tracking-wider hover:bg-stone-200 transition-colors"
              >
                Book a Call
              </Link>
              <a
                href={site.phoneHref}
                className="border border-stone-600 text-white px-8 py-4 text-sm uppercase tracking-wider hover:border-white transition-colors"
              >
                Call {site.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
