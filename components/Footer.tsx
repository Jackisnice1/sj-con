import Link from "next/link";
import { site, nav } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="bg-ink text-stone-300 mt-32">
      <div className="max-w-container mx-auto container-px py-20">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-9 h-9 bg-white text-ink flex items-center justify-center font-display font-semibold text-lg">
                SJ
              </div>
              <span className="font-display text-xl text-white">
                {site.name}
              </span>
            </div>
            <p className="text-stone-400 max-w-sm leading-relaxed">
              {site.description}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white text-sm font-medium mb-4 uppercase tracking-wider">
              Navigate
            </h4>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-stone-400 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-medium mb-4 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={site.phoneHref}
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.emailHref}
                  className="text-stone-400 hover:text-white transition-colors break-all"
                >
                  {site.email}
                </a>
              </li>
              <li className="text-stone-400">{site.address}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-700 mt-16 pt-8 flex flex-col md:flex-row justify-between gap-4 text-xs text-stone-500">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Licensed & insured in the State of Michigan.</p>
        </div>
      </div>
    </footer>
  );
}
