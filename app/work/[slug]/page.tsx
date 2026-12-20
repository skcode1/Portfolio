import { notFound, redirect } from "next/navigation";
import { FLAGSHIP_PROJECTS } from "@/data/projects";

interface WorkRedirectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return FLAGSHIP_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default async function WorkRedirectPage({
  params,
}: WorkRedirectPageProps) {
  const { slug } = await params;
  const exists = FLAGSHIP_PROJECTS.some((project) => project.slug === slug);
  if (!exists) {
    notFound();
  }
  redirect(`/projects/${slug}`);
}
