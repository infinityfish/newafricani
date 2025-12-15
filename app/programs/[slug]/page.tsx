import { notFound } from "next/navigation";
import Link from "next/link";
import { programs, getProgramBySlug, getAllProgramSlugs } from "@/data/programs";
import {
  Hero,
  HeroContent,
  HeroTitle,
  HeroDescription,
} from "@/components/ui/Hero";
import {
  Section,
  SectionHeader,
  SectionTitle,
} from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { CheckCircle2 } from "lucide-react";

export async function generateStaticParams() {
  const slugs = getAllProgramSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const program = getProgramBySlug(params.slug);

  if (!program) {
    return {
      title: "Program Not Found | NAIHT",
    };
  }

  return {
    title: `${program.title} | NAIHT`,
    description: program.description,
  };
}

export default function ProgramDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const program = getProgramBySlug(params.slug);

  if (!program) {
    notFound();
  }

  const Icon = program.icon;

  return (
    <>
      <Hero variant={program.color === "primary" ? "primary" : "secondary"}>
        <HeroContent className="py-16 md:py-20">
          <div className="flex items-start gap-6 mb-6">
            <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Icon className="w-9 h-9" />
            </div>
            <div>
              <HeroTitle className="text-4xl md:text-5xl mb-4">
                {program.title}
              </HeroTitle>
            </div>
          </div>
          <HeroDescription className="max-w-3xl">
            {program.description}
          </HeroDescription>
        </HeroContent>
      </Hero>

      <Section variant="default">
        <div className="max-w-4xl mx-auto">
          <SectionHeader>
            <SectionTitle>Program Overview</SectionTitle>
          </SectionHeader>

          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-gray-700 leading-relaxed">
              {program.overview ||
                `The ${program.title} program at NAIHT provides comprehensive education and practical training to prepare students for successful careers in their chosen field. Our curriculum is designed to meet industry demands and equip students with the skills needed to excel.`}
            </p>
          </div>

          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6">Specializations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {program.specializations.map((spec, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-800 font-medium">{spec}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {program.duration && (
            <div className="mb-12">
              <Card>
                <CardHeader>
                  <h3 className="text-xl font-bold">Program Duration</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{program.duration}</p>
                </CardContent>
              </Card>
            </div>
          )}

          {program.admissionRequirements && program.admissionRequirements.length > 0 && (
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6">Admission Requirements</h3>
              <Card>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    {program.admissionRequirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#0052FF] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}

          {program.careerOutcomes && program.careerOutcomes.length > 0 && (
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6">Career Outcomes</h3>
              <Card>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    {program.careerOutcomes.map((outcome, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#8B2C8B] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </Section>

      <Section variant="primary">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Join This Program?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Take the next step in your educational journey. Contact us to learn
            more about admissions and how to apply.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                variant="secondary"
                size="lg"
              >
                Apply Now
              </Button>
            </Link>
            <Link href="/programs">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10"
              >
                View All Programs
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
