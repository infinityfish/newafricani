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
import { Award, Target, Eye, Users, GraduationCap, Globe } from "lucide-react";

export const metadata = {
  title: "About Us | NAIHT",
  description:
    "Learn about the New African Institute of Health & Technology, our mission, vision, and commitment to quality education in Cameroon.",
};

export default function AboutPage() {
  return (
    <>
      <Hero variant="primary">
        <HeroContent className="py-16 md:py-20">
          <div className="max-w-3xl">
            <HeroTitle className="text-4xl md:text-5xl">About NAIHT</HeroTitle>
            <HeroDescription>
              Empowering Africa's next generation through quality hybrid education in
              Health Sciences, Technology, Business, and Innovation—available in-person in Yaounde, Cameroon and online.
            </HeroDescription>
          </div>
        </HeroContent>
      </Hero>

      <Section variant="default">
        <div className="max-w-4xl mx-auto">
          <SectionHeader>
            <SectionTitle>Who We Are</SectionTitle>
          </SectionHeader>

          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-gray-700 leading-relaxed mb-6">
              The New African Institute of Health & Technology (NAIHT) is a
              premier educational institution dedicated to providing world-class
              education across multiple disciplines. With our main campus located in the heart of
              Yaounde, Cameroon, and comprehensive online learning options, we are committed to nurturing the next
              generation of leaders, innovators, and professionals who will
              shape Africa's future.
            </p>
            <p className="text-gray-700 leading-relaxed">
              As an officially registered and accredited institution, NAIHT
              offers comprehensive programs in Applied Artificial Intelligence
              for Business, Health Sciences, Business Administration,
              Technology, and Agric Business. Our innovative hybrid model allows students to choose between attending classes in-person at our Yaounde campus or participating online, providing flexibility without compromising educational quality. Our curriculum combines
              theoretical knowledge with practical experience to ensure our
              graduates are well-prepared for the challenges of the modern
              workforce.
            </p>
          </div>
        </div>
      </Section>

      <Section variant="gray">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <Card hover className="h-full">
            <CardHeader>
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-7 h-7 text-[#0052FF]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                To provide accessible, high-quality education that empowers
                students with the knowledge, skills, and values needed to excel
                in their chosen fields and contribute meaningfully to society's
                development.
              </p>
            </CardContent>
          </Card>

          <Card hover className="h-full">
            <CardHeader>
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Eye className="w-7 h-7 text-[#8B2C8B]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                To be a leading institution of higher learning in Africa,
                recognized for academic excellence, innovation, and the
                production of graduates who are agents of positive change in
                their communities and beyond.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section variant="default">
        <SectionHeader>
          <SectionTitle>Why Choose NAIHT?</SectionTitle>
          <SectionDescription>
            Discover what sets us apart as a premier educational institution
          </SectionDescription>
        </SectionHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <Award className="w-8 h-8 text-[#0052FF]" />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-3">Accredited Programs</h3>
            <p className="text-gray-600">
              Officially registered and recognized by Cameroon's Ministry of
              Higher Education
            </p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-[#8B2C8B]" />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-3">Expert Faculty</h3>
            <p className="text-gray-600">
              Learn from experienced professionals and industry leaders who are
              passionate about education
            </p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <GraduationCap className="w-8 h-8 text-[#0052FF]" />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-3">Quality Education</h3>
            <p className="text-gray-600">
              Cutting-edge curriculum designed to meet current and future
              industry demands
            </p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                <Globe className="w-8 h-8 text-[#8B2C8B]" />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-3">Hybrid Learning Model</h3>
            <p className="text-gray-600">
              Flexible education: study in-person at our Yaounde, Cameroon campus or join us online from anywhere in the world
            </p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <Target className="w-8 h-8 text-[#0052FF]" />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-3">Career-Focused</h3>
            <p className="text-gray-600">
              Programs designed with real-world applications and career outcomes
              in mind
            </p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                <Award className="w-8 h-8 text-[#8B2C8B]" />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-3">Student Success</h3>
            <p className="text-gray-600">
              Dedicated to supporting students throughout their academic journey
              and beyond
            </p>
          </div>
        </div>
      </Section>

      <Section variant="primary">
        <div className="max-w-4xl mx-auto">
          <SectionHeader>
            <SectionTitle className="text-white">Accreditation</SectionTitle>
          </SectionHeader>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold mb-4">Official Registration</h3>
            <p className="text-white/90 mb-6">
              The New African Institute of Health & Technology is officially
              registered and accredited by the Ministry of Higher Education of
              Cameroon (MINESUP). Our programs meet national educational
              standards and are recognized for quality and excellence.
            </p>
            <div className="bg-white/10 rounded-lg p-4 font-mono text-sm md:text-base">
              Reg.No 23-05684/NHA/MINESUP/DDES/ESUP/SDA/MF
            </div>
          </div>
        </div>
      </Section>

      <Section variant="gray">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Join Our Community</h2>
          <p className="text-lg text-gray-600 mb-8">
            Become part of a vibrant academic community dedicated to excellence,
            innovation, and making a positive impact on society.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/programs"
              className="inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 bg-[#0052FF] text-white hover:bg-[#003399] px-6 py-3 text-base min-h-[44px]"
            >
              Explore Programs
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 border-2 border-[#0052FF] text-[#0052FF] hover:bg-[#0052FF] hover:text-white px-6 py-3 text-base min-h-[44px]"
            >
              Contact Us
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
