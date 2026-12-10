import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { apps, privacyHref, termsHref } from "@/lib/apps";

export const metadata: Metadata = {
  title: "Apps",
  description:
    "Mobile apps built by Advanta AI, with each app's privacy policy and terms of use.",
  alternates: { canonical: "/apps" },
};

export default function AppsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-24 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">Our Apps</h1>
            <p className="text-gray-600 max-w-2xl">
              Apps built and published by Advanta AI. Each app has its own privacy
              policy and terms of use below.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {apps.map((app) => (
              <div
                key={app.slug}
                id={app.slug}
                className="rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    {app.platform}
                  </span>
                  <span
                    className={`text-xs font-semibold rounded-full px-2.5 py-1 ${
                      app.status === "live"
                        ? "bg-green-100 text-green-700"
                        : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    {app.status === "live" ? "On the App Store" : "Coming soon"}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{app.name}</h2>
                <p className="text-gray-600 mb-6 flex-1">{app.tagline}</p>
                <div className="flex flex-wrap gap-3 text-sm">
                  {app.appStoreUrl && (
                    <a
                      href={app.appStoreUrl}
                      className="rounded-lg bg-gray-900 text-white px-4 py-2 font-semibold hover:bg-gray-800"
                    >
                      Download on the App Store
                    </a>
                  )}
                  <Link
                    href={privacyHref(app)}
                    className="rounded-lg border border-gray-300 px-4 py-2 font-semibold text-gray-800 hover:bg-gray-50"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href={termsHref(app)}
                    className="rounded-lg border border-gray-300 px-4 py-2 font-semibold text-gray-800 hover:bg-gray-50"
                  >
                    Terms of Use
                  </Link>
                  {app.websiteUrl && (
                    <a
                      href={app.websiteUrl}
                      className="rounded-lg px-4 py-2 font-semibold text-blue-600 hover:underline"
                    >
                      Website
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-12 text-sm text-gray-500">
            Support for any app: <a href="mailto:hello@advanta-ai.com" className="text-blue-600 hover:underline">hello@advanta-ai.com</a>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
