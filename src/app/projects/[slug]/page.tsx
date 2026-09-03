import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Terminal, ArrowLeft } from "lucide-react";
import { projects, getProject } from "@/data/projects";
import { ProjectDetail } from "@/components/projects/ProjectDetail";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.name} — ${project.subtitle}`,
    description: project.description,
    openGraph: {
      title: `${project.name} | Adarsh Singh Portfolio`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const actions = [
    { label: "[ BACK TO TERMINAL ]", url: "/", isExternal: false },
    ...(project.live
      ? [{ label: "[ LIVE DEMO ↗ ]", url: project.live, isExternal: true }]
      : []),
    ...(project.source
      ? [{ label: "[ SOURCE CODE ↗ ]", url: project.source, isExternal: true }]
      : []),
  ];

  return (
    <main className="min-h-screen bg-[#080808] text-[#F2F2F2] flex flex-col items-center justify-start p-3 sm:p-6 font-mono">
      <div className="w-full max-w-4xl space-y-4">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between p-3 bg-[#0D0D0D] border border-[#242424] rounded-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-[#C8FF00] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>RETURN TO TERMINAL</span>
          </Link>
          <div className="flex items-center gap-2 text-xs text-[#A1A1A1]">
            <Terminal className="w-3.5 h-3.5 text-[#C8FF00]" />
            <span>/projects/{project.slug}</span>
          </div>
        </div>

        {/* Project Detail Case Study */}
        <ProjectDetail project={project} actions={actions} />
      </div>
    </main>
  );
}
