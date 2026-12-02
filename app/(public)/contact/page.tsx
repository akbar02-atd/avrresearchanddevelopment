"use client";

import { ContactForm } from "@/components/public/ContactForm";
import { telHref } from "@/lib/cms";
import { useCms } from "@/lib/useCms";

export default function ContactPage() {
  const { s } = useCms();

  const mobiles = [s("mobile_1"), s("mobile_2")].filter(Boolean);
  const landline = s("landline");
  const email = s("email");
  const address = s("address");
  const hours = s("hours");

  return (
    <section className="mx-auto max-w-6xl overflow-x-hidden px-4 sm:px-6 py-16 sm:py-20 md:py-24">
      <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-brass-dim">
        {s("contact_eyebrow", "Contact Us")}
      </p>
      <h1 className="mt-3 max-w-xl font-display text-3xl leading-tight text-ink md:text-5xl">
        {s("contact_title", "Get in touch")}
      </h1>
      <p className="mt-4 max-w-lg text-sm sm:text-base text-slate">{s("contact_subtitle")}</p>

      <div className="mt-10 grid gap-10 border-t border-line pt-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="font-display text-lg text-ink">Send a message</h2>
          <div className="mt-5">
            <ContactForm />
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="card card-accent !p-6 sm:!p-7">
            <h2 className="font-display text-lg text-ink mb-5">Direct Contact</h2>
            <dl className="space-y-5 text-sm">
              {address && (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-brass-dim">Address</dt>
                  <dd className="mt-1 text-ink leading-relaxed">{address}</dd>
                </div>
              )}

              {mobiles.length > 0 && (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-brass-dim">Mobile</dt>
                  <dd className="mt-1 text-ink">
                    {mobiles.map((m, i) => (
                      <span key={m}>
                        {i > 0 && " / "}
                        <a href={telHref(m)} className="hover:text-steel transition-colors">
                          {m}
                        </a>
                      </span>
                    ))}
                  </dd>
                </div>
              )}

              {landline && (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-brass-dim">Landline</dt>
                  <dd className="mt-1 text-ink">
                    <a href={telHref(landline)} className="hover:text-steel transition-colors">
                      {landline}
                    </a>
                  </dd>
                </div>
              )}

              {email && (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-brass-dim">Email</dt>
                  <dd className="mt-1 text-ink">
                    <a href={`mailto:${email}`} className="break-all hover:text-steel transition-colors">
                      {email}
                    </a>
                  </dd>
                </div>
              )}

              {hours && (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-brass-dim">Hours</dt>
                  <dd className="mt-1 text-ink">{hours}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}




