import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage from "@/components/apps/LegalPage";
import { apps, getApp, privacySections } from "@/lib/apps";

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const app = getApp((await params).slug);
  if (!app) return {};
  return {
    title: `${app.name} Privacy Policy | Advanta AI`,
    description: `How ${app.name} collects, uses and protects your information.`,
    alternates: { canonical: `/apps/${app.slug}/privacy` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const app = getApp((await params).slug);
  if (!app) notFound();
  return (
    <LegalPage
      app={app}
      heading="Privacy Policy"
      sections={privacySections(app)}
      otherHref={`/apps/${app.slug}/terms`}
      otherLabel={`${app.name} Terms of Use`}
    />
  );
}
