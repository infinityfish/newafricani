import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-9xl font-bold text-[#0052FF] mb-4">404</h1>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Page Not Found
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Sorry, we couldn't find the page you're looking for. The page might
          have been moved or doesn't exist.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="primary" size="lg">
              <Home className="w-5 h-5" />
              Go Home
            </Button>
          </Link>
        </div>
        <div className="mt-12 pt-12 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-4">Looking for something specific?</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link href="/programs" className="text-[#0052FF] hover:underline">
              Programs
            </Link>
            <Link href="/about" className="text-[#0052FF] hover:underline">
              About Us
            </Link>
            <Link href="/admissions" className="text-[#0052FF] hover:underline">
              Admissions
            </Link>
            <Link href="/contact" className="text-[#0052FF] hover:underline">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
