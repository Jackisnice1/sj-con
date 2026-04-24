import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/config";

export const metadata = {
  title: "Portfolio — SJ Construction",
  description: "Recent custom homes, remodels, and commercial projects.",
};

export default function PortfolioPage() {
  return (
    <>
      {/* Page header */}
      <section className="pt-20 md:pt-32 pb-16">
        <div className="max-w-container mx-auto container-px">
          <div className="flex items-center gap-3 mb-8 text-sm text-stone-500 fade-up">
            <span className="w-10 h-px bg-stone-400" />
            <span className="uppercase tracking-widest">Our Portfolio</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-ink max-w-4xl fade-up-delay-1">
            Projects we're <span className="italic text-stone-500">proud of.</span>
          </h1>
          <p className="mt-10 text-lg text-stone-600 max-w-2xl leading-relaxed fade-up-delay-2">
            A cross-section of recent work across custom homes, remodels, and
            commercial spaces throughout West Michigan.
          </p>
        </div>
      </section>

      {/* Projects grid */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-container mx-auto container-px">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            {projects.map((project, i) => (
              <article
                key={project.slug}
                className={`group ${i % 2 === 1 ? "md:mt-20" : ""}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-stone-200 mb-6">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-stone-500 mb-3">
                  <span>{project.category}</span>
                  <span>·</span>
                  <span>{project.location}</span>
                  <span>·</span>
                  <span>{project.year}</span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl text-ink mb-4">
                  {project.title}
                </h2>
                <p className="text-stone-600 leading-relaxed max-w-lg">
                  {project.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-container mx-auto container-px">
          <div className="border-t border-stone-200 pt-20 text-center">
            <h2 className="font-display text-4xl md:text-5xl text-ink max-w-2xl mx-auto">
              Ready to start yours?
            </h2>
            <Link
              href="/book"
              className="inline-block mt-10 bg-ink text-white px-8 py-4 text-sm uppercase tracking-wider hover:bg-stone-700 transition-colors"
            >
              Book a Call
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
