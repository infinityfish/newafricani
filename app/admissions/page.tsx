import Link from "next/link";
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
  SectionDescription,
} from "@/components/ui/Section";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FileText, CheckCircle2, Phone, Mail } from "lucide-react";

export const metadata = {
  title: "Admissions | NAIHT",
  description:
    "Learn about the admission process, requirements, and how to apply to the New African Institute of Health & Technology.",
};

export default function AdmissionsPage() {
  return (
    <>
      <Hero variant="secondary">
        <HeroContent className="py-16 md:py-20">
          <div className="max-w-3xl">
            <HeroTitle className="text-4xl md:text-5xl">Admissions</HeroTitle>
            <HeroDescription>
              Begin your journey to academic excellence. Learn about our
              admission process and requirements for both in-person (Yaounde) and online programs.
            </HeroDescription>
          </div>
        </HeroContent>
      </Hero>

      <Section variant="default">
        <SectionHeader>
          <SectionTitle>How to Apply</SectionTitle>
          <SectionDescription>
            Follow these simple steps to start your application process
          </SectionDescription>
        </SectionHeader>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {[
              {
                step: "1",
                title: "Choose Your Program",
                description:
                  "Review our program offerings and select the one that aligns with your career goals and interests.",
              },
              {
                step: "2",
                title: "Prepare Required Documents",
                description:
                  "Gather all necessary documents including transcripts, identification, and any other required materials.",
              },
              {
                step: "3",
                title: "Contact Admissions",
                description:
                  "Reach out to our admissions team to discuss your application and get answers to any questions.",
              },
              {
                step: "4",
                title: "Submit Your Application",
                description:
                  "Complete and submit your application along with all required documents for review.",
              },
            ].map((item) => (
              <Card key={item.step} hover>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#8B2C8B] text-white rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section variant="gray">
        <div className="max-w-4xl mx-auto">
          <SectionHeader>
            <SectionTitle>General Requirements</SectionTitle>
            <SectionDescription>
              Standard admission requirements for all programs
            </SectionDescription>
          </SectionHeader>

          <Card>
            <CardContent className="p-8">
              <ul className="space-y-4">
                {[
                  "Completed secondary education or equivalent qualification",
                  "Official transcripts from previous institutions",
                  "Valid identification document (National ID or Passport)",
                  "Passport-sized photographs",
                  "Application form (available from admissions office)",
                  "Program-specific requirements may apply",
                ].map((requirement, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{requirement}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section variant="default">
        <div className="max-w-4xl mx-auto">
          <SectionHeader>
            <SectionTitle>Program-Specific Requirements</SectionTitle>
            <SectionDescription>
              Some programs may have additional requirements
            </SectionDescription>
          </SectionHeader>

          <div className="grid md:grid-cols-2 gap-6">
            <Card hover>
              <CardHeader>
                <h3 className="text-xl font-bold">Health Sciences</h3>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Additional requirements for Medical School Prep and Nursing
                  programs:
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#0052FF]">•</span>
                    <span>Strong background in sciences</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0052FF]">•</span>
                    <span>Medical fitness certificate may be required</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card hover>
              <CardHeader>
                <h3 className="text-xl font-bold">AI & Technology</h3>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Additional requirements for technology programs:
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#0052FF]">•</span>
                    <span>Basic computer literacy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0052FF]">•</span>
                    <span>Mathematics and science background recommended</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card hover>
              <CardHeader>
                <h3 className="text-xl font-bold">Business Administration</h3>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Requirements for business programs:
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#0052FF]">•</span>
                    <span>Basic mathematics proficiency</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0052FF]">•</span>
                    <span>English or French language proficiency</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card hover>
              <CardHeader>
                <h3 className="text-xl font-bold">Agric Business</h3>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Requirements for agricultural programs:
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#0052FF]">•</span>
                    <span>Interest in agriculture and sustainability</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0052FF]">•</span>
                    <span>Basic science background</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>

      <Section variant="primary">
        <div className="max-w-4xl mx-auto">
          <SectionHeader>
            <SectionTitle className="text-white">
              Need Help with Your Application?
            </SectionTitle>
            <SectionDescription className="text-white/90">
              Our admissions team is here to guide you through the process
            </SectionDescription>
          </SectionHeader>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-[#0052FF]" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Call Us</h3>
                    <a
                      href="tel:650792410"
                      className="text-[#0052FF] hover:underline"
                    >
                      650-792-410
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-[#8B2C8B]" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Visit Our Office</h3>
                    <p className="text-gray-600 text-sm">
                      Yaounde - ETOUG EBE next to BLING PRESSING
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Link href="/contact">
              <Button
                variant="secondary"
                size="lg"
              >
                Contact Admissions
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
