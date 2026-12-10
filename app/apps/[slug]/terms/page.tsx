import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage from "@/components/apps/LegalPage";
import { apps, getApp, termsSections } from "@/lib/apps";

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
    title: `${app.name} Terms of Use | Advanta AI`,
    description: `The user agreement for ${app.name}.`,
    alternates: { canonical: `/apps/${app.slug}/terms` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const app = getApp((await params).slug);
  if (!app) notFound();
  return (
    <LegalPage
      app={app}
      heading="Terms of Use"
      sections={termsSections(app)}
      otherHref={`/apps/${app.slug}/privacy`}
      otherLabel={`${app.name} Privacy Policy`}
    />
  );
}
