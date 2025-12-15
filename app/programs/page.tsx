import { programs } from "@/data/programs";
import { ProgramCard } from "@/components/ui/ProgramCard";
import {
  Section,
  SectionHeader,
  SectionTitle,
  SectionDescription,
} from "@/components/ui/Section";
import {
  Hero,
  HeroContent,
  HeroTitle,
  HeroDescription,
} from "@/components/ui/Hero";

export const metadata = {
  title: "Programs | NAIHT",
  description:
    "Explore our comprehensive programs in AI, Health Sciences, Business Administration, Technology, and Agric Business at the New African Institute of Health & Technology.",
};

export default function ProgramsPage() {
  return (
    <>
      <Hero variant="primary">
        <HeroContent className="py-16 md:py-20">
          <div className="max-w-3xl">
            <HeroTitle className="text-4xl md:text-5xl">Our Programs</HeroTitle>
            <HeroDescription>
              Discover world-class hybrid education across multiple disciplines
              designed to prepare you for the challenges and opportunities of
              tomorrow. All programs available in-person in Yaounde, Cameroon and online.
            </HeroDescription>
          </div>
        </HeroContent>
      </Hero>

      <Section variant="default">
        <SectionHeader>
          <SectionTitle>All Programs</SectionTitle>
          <SectionDescription>
            Choose from our diverse range of programs designed to meet the
            demands of today's job market
          </SectionDescription>
        </SectionHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {programs.map((program, index) => (
            <ProgramCard
              key={program.id}
              title={program.shortTitle}
              description={program.description}
              specializations={program.specializations}
              icon={program.icon}
              href={`/programs/${program.slug}`}
              color={index % 2 === 0 ? "primary" : "secondary"}
            />
          ))}
        </div>
      </Section>

      <Section variant="gray">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Apply?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Have questions about our programs? Contact our admissions team to
            learn more about how NAIHT can help you achieve your educational
            and career goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 bg-[#0052FF] text-white hover:bg-[#003399] px-6 py-3 text-base min-h-[44px]"
            >
              Contact Admissions
            </a>
            <a
              href="/admissions"
              className="inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 border-2 border-[#0052FF] text-[#0052FF] hover:bg-[#0052FF] hover:text-white px-6 py-3 text-base min-h-[44px]"
            >
              View Requirements
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
