import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import {
  Hero,
  HeroContent,
  HeroTitle,
  HeroDescription,
  HeroActions,
} from "@/components/ui/Hero";
import {
  Section,
  SectionHeader,
  SectionTitle,
  SectionDescription,
} from "@/components/ui/Section";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { programs } from "@/data/programs";
import { GraduationCap, Users, Award, Globe } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero variant="primary">
        <HeroContent>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <HeroTitle>
                Transform Your Future with{" "}
                <span className="text-white/90">Quality Education</span>
              </HeroTitle>
              <HeroDescription>
                New African Institute of Health & Technology offers cutting-edge
                programs in AI, Health Sciences, Business, Technology, and
                Agriculture. Study in-person in Yaounde, Cameroon or online—our hybrid approach empowers Africa's next generation of leaders.
              </HeroDescription>
              <HeroActions>
                <Link href="/programs">
                  <Button variant="secondary" size="lg">
                    Explore Programs
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    variant="outline"
                    size="lg"
                    className="bg-white/10 border-white text-white hover:bg-white hover:text-[#0052FF]"
                  >
                    Apply Now
                  </Button>
                </Link>
              </HeroActions>
            </div>
            <div className="hidden lg:block">
              <div className="relative overflow-hidden shadow-2xl">
                <Image
                  src="/african-students.jpeg"
                  alt="NAIHT Students"
                  width={600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </HeroContent>
      </Hero>

      {/* Stats Section */}
      <Section variant="gray">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="flex justify-center mb-3">
              <div className="w-16 h-16 bg-[#0052FF]/10 rounded-full flex items-center justify-center">
                <GraduationCap className="w-8 h-8 text-[#0052FF]" />
              </div>
            </div>
            <div className="text-3xl font-bold text-[#0052FF] mb-1">INNOVATIVE</div>
            <div className="text-sm text-gray-600">Programs</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-3">
              <div className="w-16 h-16 bg-[#8B2C8B]/10 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-[#8B2C8B]" />
              </div>
            </div>
            <div className="text-3xl font-bold text-[#8B2C8B] mb-1">Expert</div>
            <div className="text-sm text-gray-600">Faculty</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-3">
              <div className="w-16 h-16 bg-[#0052FF]/10 rounded-full flex items-center justify-center">
                <Award className="w-8 h-8 text-[#0052FF]" />
              </div>
            </div>
            <div className="text-3xl font-bold text-[#0052FF] mb-1">Accredited</div>
            <div className="text-sm text-gray-600">Institution</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-3">
              <div className="w-16 h-16 bg-[#8B2C8B]/10 rounded-full flex items-center justify-center">
                <Globe className="w-8 h-8 text-[#8B2C8B]" />
              </div>
            </div>
            <div className="text-3xl font-bold text-[#8B2C8B] mb-1">Hybrid</div>
            <div className="text-sm text-gray-600">Online and in-person</div>
          </div>
        </div>
      </Section>

      {/* Programs Section */}
      <Section variant="default">
        <SectionHeader>
          <SectionTitle>Our Programs</SectionTitle>
          <SectionDescription>
            Discover world-class education across multiple disciplines designed
            to prepare you for tomorrow's challenges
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
        <div className="text-center mt-12">
          <Link href="/programs">
            <Button variant="primary" size="lg">
              View All Programs
            </Button>
          </Link>
        </div>
      </Section>

      {/* Why Choose NAIHT Section */}
      <Section variant="primary">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose NAIHT?
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Accredited Programs</h3>
                  <p className="text-white/80">
                    Officially registered and recognized by Cameroon's Ministry of Higher Education
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Quality Education</h3>
                  <p className="text-white/80">
                    Cutting-edge curriculum designed to meet industry demands
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Expert Faculty</h3>
                  <p className="text-white/80">
                    Learn from experienced professionals and industry leaders
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Hybrid Learning</h3>
                  <p className="text-white/80">
                    Flexible study options: attend in-person in Yaounde, Cameroon or study online from anywhere
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-4">Registration Details</h3>
              <p className="text-white/90 mb-4">
                New African Institute of Health & Technology is officially
                registered with:
              </p>
              <div className="bg-white/10 rounded-lg p-4 font-mono text-sm">
                Reg.No 23-05684/NHA/MINESUP/DDES/ESUP/SDA/MF
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section variant="secondary">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Apply
            now and take the first step towards your dream career.
          </p>
          <HeroActions className="justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                className="!bg-white !text-[#8B2C8B] hover:!bg-gray-100 font-medium"
              >
                Apply Now
              </Button>
            </Link>
            <Link href="/about">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10"
              >
                Learn More
              </Button>
            </Link>
          </HeroActions>
        </div>
      </Section>
    </>
  );
}
