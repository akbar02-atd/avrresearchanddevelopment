"use client";

import Link from "next/link";
import { useCms } from "@/lib/useCms";

export default function ProductsPage() {
  const { cms, s } = useCms();

  return (
    <div className="min-h-screen overflow-x-hidden bg-white pt-20 sm:pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 mb-1.5">
            {s("products_eyebrow", "Platforms & Toolkits")}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            {s("products_title", "AVR Products & Frameworks")}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">{s("products_subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cms.products.map((prod) => (
            <article
              key={prod.id}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden bg-white">
                  {prod.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  ) : (
                    <div className="h-full w-full     flex items-end p-5">
                      <span className="text-xs font-semibold uppercase tracking-widest text-teal-300">
                        AVR Platform
                      </span>
                    </div>
                  )}
                  {prod.tag && (
                    <span className="absolute top-3 left-3 text-[11px] font-semibold bg-white/95 backdrop-blur-xs text-slate-800 px-2.5 py-1 rounded-full shadow-xs">
                      {prod.tag}
                    </span>
                  )}
                </div>

                <div className="p-5 sm:p-6">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-800 transition-colors">
                    {prod.name}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{prod.summary}</p>
                  {prod.highlights.length > 0 && (
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {prod.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-teal-700 font-bold mt-0.5">&bull;</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-slate-100">
                <Link
                  href={`/contact?subject=${encodeURIComponent("Product demo: " + prod.name)}`}
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-white hover:bg-white text-white text-sm font-semibold transition-colors"
                >
                  Request Demo
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}






