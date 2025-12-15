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
import { Card, CardContent } from "@/components/ui/Card";
import { Phone, MapPin, Clock, Instagram, Facebook } from "lucide-react";

export const metadata = {
  title: "Contact Us | NAIHT",
  description:
    "Get in touch with the New African Institute of Health & Technology. Visit us, call us, or connect on social media.",
};

export default function ContactPage() {
  return (
    <>
      <Hero variant="primary">
        <HeroContent className="py-16 md:py-20">
          <div className="max-w-3xl">
            <HeroTitle className="text-4xl md:text-5xl">Contact Us</HeroTitle>
            <HeroDescription>
              Have questions? We're here to help. Reach out to us through any
              of the channels below.
            </HeroDescription>
          </div>
        </HeroContent>
      </Hero>

      <Section variant="default">
        <div className="max-w-5xl mx-auto">
          <SectionHeader>
            <SectionTitle>Get in Touch</SectionTitle>
          </SectionHeader>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Contact Information */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-[#0052FF]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Phone</h3>
                      <a
                        href="tel:650792410"
                        className="text-[#0052FF] hover:underline text-lg"
                      >
                        650-792-410
                      </a>
                      <p className="text-sm text-gray-600 mt-1">
                        Call us for immediate assistance
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-[#8B2C8B]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Location</h3>
                      <p className="text-gray-700">
                        Yaounde - ETOUG EBE next to BLING PRESSING, 300 meters
                        from the Baptist Hospital
                      </p>
                      <p className="text-sm text-gray-600 mt-2">
                        Cameroon
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-[#0052FF]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">Office Hours</h3>
                      <div className="space-y-1 text-gray-700">
                        <p>Monday - Friday: 9:00 AM - 4:00 PM</p>
                        <p>Saturday: by appointment only</p>
                        <p>Sunday: Closed</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Map or Additional Info */}
            <div>
              <Card className="h-full">
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-4">Visit Our Campus</h3>
                  <div className="aspect-video bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                    <MapPin className="w-12 h-12 text-gray-400" />
                  </div>
                  <p className="text-gray-700 mb-4">
                    We welcome prospective students and visitors to tour our
                    campus. Please call ahead to schedule a visit and ensure we
                    can provide you with the best experience.
                  </p>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Directions:</strong>
                    </p>
                    <p className="text-sm text-gray-600">
                      Located at ETOUG EBE, easily accessible from central
                      Yaounde. Look for BLING PRESSING as a landmark, we are
                      next door. The Baptist Hospital is 300 meters away.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Application Form Section */}
          <Card>
            <CardContent className="p-8">
              <h3 className="font-bold text-2xl mb-4 text-center">
                Apply or Inquire Now
              </h3>
              <p className="text-gray-600 text-center mb-6">
                Ready to start your journey with NAIHT? Fill out our
                application or inquiry form, and our admissions team will get
                back to you shortly.
              </p>
              <div className="bg-gray-100 rounded-lg p-8 text-center">
                <p className="text-gray-600 mb-4">
                  Contact form will be embedded here via Google Forms
                </p>
                <p className="text-sm text-gray-500">
                  In the meantime, please call us at{" "}
                  <a href="tel:650792410" className="text-[#0052FF] hover:underline font-semibold">
                    650-792-410
                  </a>{" "}
                  to speak with our admissions team directly.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Social Media Section */}
      <Section variant="gray">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Connect With Us</h2>
          <p className="text-lg text-gray-600 mb-8">
            Follow us on social media to stay updated with the latest news,
            events, and announcements from NAIHT.
          </p>

          <div className="flex justify-center gap-6">
            <a
              href="https://www.instagram.com/newafricaninstitute"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white rounded-full px-6 py-4 shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <Instagram className="w-6 h-6 text-[#E4405F]" />
              <span className="font-semibold">Instagram</span>
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61577338931135"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white rounded-full px-6 py-4 shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <Facebook className="w-6 h-6 text-[#1877F2]" />
              <span className="font-semibold">Facebook</span>
            </a>
          </div>
        </div>
      </Section>

      {/* Accreditation Section */}
      <Section variant="primary">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">Official Registration</h3>
          <p className="text-white/90 mb-6">
            The New African Institute of Health & Technology is officially
            registered and accredited by:
          </p>
          <div className="bg-white/10 rounded-lg p-4 font-mono text-sm md:text-base inline-block">
            Reg.No 23-05684/NHA/MINESUP/DDES/ESUP/SDA/MF
          </div>
        </div>
      </Section>
    </>
  );
}
