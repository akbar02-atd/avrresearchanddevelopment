"use client";

import { useState } from "react";
import Link from "next/link";
import { assetUrl } from "@/lib/cms";
import { useCms } from "@/lib/useCms";

type ServiceTab = "services" | "student" | "publication";

interface PublicationItem {
  id: string;
  title: string;
  description: string;
  image: string;
  badge: string;
}

const PUBLICATION_CATALOG: PublicationItem[] = [
  {
    id: "pub-1",
    title: "Journal Publications",
    badge: "Peer-Reviewed Journals",
    image: "/publications/public3.webp",
    description:
      "Support for preparing and submitting research articles to peer-reviewed national and international journals in engineering, science, technology and interdisciplinary research.",
  },
  {
    id: "pub-2",
    title: "IEEE Conference Publications",
    badge: "IEEE Xplore & Templates",
    image: "/publications/public4.webp",
    description:
      "Assistance with conference paper formatting, IEEE template preparation, submission guidelines and conference publication information.",
  },
  {
    id: "pub-3",
    title: "Scopus-Indexed Journals",
    badge: "Scopus Source Verification",
    image: "/publications/public2.webp",
    description:
      "Journal identification and source verification support for researchers seeking journals indexed in Scopus.",
  },
  {
    id: "pub-4",
    title: "UGC Journal Information",
    badge: "UGC Guidelines",
    image: "/publications/public6.webp",
    description:
      "Guidance on evaluating peer-reviewed journals using current UGC recommendations and official journal information.",
  },
  {
    id: "pub-5",
    title: "International Conferences",
    badge: "Global Symposiums",
    image: "/publications/public5.webp",
    description:
      "Information and support for identifying relevant national and international conferences in different research domains.",
  },
  {
    id: "pub-6",
    title: "Manuscript Preparation",
    badge: "Editing & Plagiarism Check",
    image: "/publications/public1.webp",
    description:
      "Research paper formatting, language improvement, reference formatting, plagiarism-report guidance and manuscript presentation.",
  },
];

function isPublicationService(category?: string, title?: string): boolean {
  const text = `${category ?? ""} ${title ?? ""}`.toLowerCase();
  return (
    text.includes("publication") ||
    text.includes("journal") ||
    text.includes("ieee") ||
    text.includes("scopus") ||
    text.includes("ugc") ||
    text.includes("conference") ||
    text.includes("manuscript") ||
    text.includes("research paper")
  );
}

function isStudentService(category?: string, title?: string): boolean {
  const text = `${category ?? ""} ${title ?? ""}`.toLowerCase();
  return (
    text.includes("student") ||
    text.includes("academic") ||
    text.includes("internship") ||
    text.includes("workshop") ||
    text.includes("training") ||
    text.includes("b.tech") ||
    text.includes("m.tech") ||
    text.includes("thesis")
  );
}

export default function ServicesPage() {
  const { cms, s } = useCms();
  const [activeTab, setActiveTab] = useState<ServiceTab>("services");

  const allServices = cms.services || [];

  const studentServices = allServices.filter(
    (srv) =>
      !isPublicationService(srv.category, srv.title) &&
      isStudentService(srv.category, srv.title)
  );
  const coreServices = allServices.filter(
    (srv) =>
      !isPublicationService(srv.category, srv.title) &&
      !isStudentService(srv.category, srv.title)
  );

  const visibleServices =
    activeTab === "student" ? studentServices : coreServices;

  return (
    <div className="min-h-screen bg-white py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto bg-white">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 mb-2">
            {s("services_eyebrow", "Capabilities & Offerings")}
          </p>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            {s("services_title", "R&D & Engineering Services")}
          </h1>
          <p className="text-slate-600 text-base">{s("services_subtitle")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4 mb-8">
          <button
            type="button"
            onClick={() => setActiveTab("services")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              activeTab === "services"
                ? "bg-teal-700 text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:border-teal-700"
            }`}
          >
            Services ({coreServices.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("student")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              activeTab === "student"
                ? "bg-teal-700 text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:border-teal-700"
            }`}
          >
            Student Services ({studentServices.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("publication")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              activeTab === "publication"
                ? "bg-teal-700 text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:border-teal-700"
            }`}
          >
            Publication / Research ({PUBLICATION_CATALOG.length})
          </button>
        </div>

        {activeTab === "publication" ? (
          <div className="max-w-4xl mx-auto bg-white">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Publication &amp; Research Support
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Structured publication assistance, journal identification, and manuscript preparation for academic and industrial researchers.
              </p>
            </div>

            <div className="divide-y divide-slate-200 bg-white">
              {PUBLICATION_CATALOG.map((item) => (
                <div
                  key={item.id}
                  className="py-6 first:pt-2 flex items-start gap-5 sm:gap-7 bg-white"
                >
                  <div className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={assetUrl(item.image)}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <span className="text-xs font-semibold text-teal-700 bg-white border border-teal-200 px-2.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="mt-3">
                      <Link
                        href={`/contact?subject=${encodeURIComponent("Publication enquiry: " + item.title)}`}
                        className="inline-flex items-center text-sm font-semibold text-teal-700 hover:text-teal-800"
                      >
                        Inquire about {item.title} &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-white">
            {visibleServices.map((srv) => (
              <div
                key={srv.id ?? srv.title}
                className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm flex flex-col justify-between"
              >
                <div>
                  {srv.category && (
                    <span className="inline-block text-xs font-semibold text-teal-700 bg-white border border-teal-200 px-3 py-1 rounded-full mb-3">
                      {srv.category}
                    </span>
                  )}
                  <h2 className="text-xl font-bold text-slate-900 mb-2">{srv.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{srv.description}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-slate-500">
                    {srv.deliverable && (
                      <>
                        Deliverable: <strong className="text-slate-800">{srv.deliverable}</strong>
                      </>
                    )}
                  </span>
                  <Link
                    href={`/contact?subject=${encodeURIComponent("Service enquiry: " + srv.title)}`}
                    className="text-sm font-semibold text-teal-700 hover:text-teal-800 shrink-0"
                  >
                    Inquire &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}