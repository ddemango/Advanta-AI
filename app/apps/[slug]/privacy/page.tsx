import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage from "@/components/apps/LegalPage";
import { apps, getApp, termsHref, privacySections } from "@/lib/apps";

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.filter((a) => !a.privacyUrl).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const app = getApp((await params).slug);
  if (!app) return {};
  return {
    title: `${app.name} Privacy Policy`,
    description: `How ${app.name} collects, uses and protects your information.`,
    alternates: { canonical: `/apps/${app.slug}/privacy` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const app = getApp((await params).slug);
  if (!app || app.privacyUrl) notFound();
  return (
    <LegalPage
      app={app}
      heading="Privacy Policy"
      sections={privacySections(app)}
      otherHref={termsHref(app)}
      otherLabel={`${app.name} Terms of Use`}
    />
  );
}
