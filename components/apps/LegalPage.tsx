import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { AppEntry, LegalSection } from "@/lib/apps";

export default function LegalPage({
  app,
  heading,
  sections,
  otherHref,
  otherLabel,
}: {
  app: AppEntry;
  heading: string;
  sections: LegalSection[];
  otherHref: string;
  otherLabel: string;
}) {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/apps" className="text-sm text-blue-600 hover:underline">
            ← All apps
          </Link>
          <div className="mt-4 mb-10">
            <p className="text-sm font-semibold text-blue-600 mb-2">{app.name}</p>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">{heading}</h1>
            <p className="text-gray-500">Effective: {app.effectiveDate}</p>
          </div>
          <div className="space-y-8">
            {sections.map((s) => (
              <section key={s.title}>
                <h2 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h2>
                {s.body.map((p, i) => (
                  <p key={i} className="text-gray-600 leading-relaxed mb-3">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
          <p className="mt-12 text-sm text-gray-500">
            See also:{" "}
            {otherHref.startsWith("http") ? (
              <a href={otherHref} className="text-blue-600 hover:underline">
                {otherLabel}
              </a>
            ) : (
              <Link href={otherHref} className="text-blue-600 hover:underline">
                {otherLabel}
              </Link>
            )}
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
