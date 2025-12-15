import {
  Brain,
  Heart,
  Briefcase,
  Cpu,
  Sprout,
  type LucideIcon,
} from "lucide-react";

export interface Program {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
  color: "primary" | "secondary";
  specializations: string[];
  overview?: string;
  duration?: string;
  admissionRequirements?: string[];
  careerOutcomes?: string[];
}

export const programs: Program[] = [
  {
    id: "ai-business",
    slug: "ai-business",
    title: "Applied Artificial Intelligence for Business",
    shortTitle: "Applied AI for Business",
    description:
      "Master the intersection of AI and business strategy to drive innovation and growth in the digital age.",
    icon: Brain,
    color: "primary",
    specializations: [
      "Generative AI for Marketing and Sales",
      "Business Intelligence & Analytics",
      "AI Strategy & Implementation",
      "Data-Driven Decision Making",
    ],
    overview:
      "Our Applied AI for Business program equips students with cutting-edge skills in artificial intelligence and machine learning, tailored specifically for business applications. Learn to leverage AI technologies to solve real-world business challenges and drive organizational success.",
  },
  {
    id: "health-sciences",
    slug: "health-sciences",
    title: "Health Sciences",
    shortTitle: "Health Sciences",
    description:
      "Comprehensive healthcare education preparing students for careers in medicine, nursing, and health management.",
    icon: Heart,
    color: "secondary",
    specializations: [
      "Medical School Preparation",
      "Nursing Programs",
      "Healthcare Management",
      "Clinical Practice",
    ],
    overview:
      "Our Health Sciences program provides a solid foundation for students pursuing careers in healthcare. Whether preparing for medical school or training to become a registered nurse, our curriculum combines theoretical knowledge with practical clinical experience.",
  },
  {
    id: "business-admin",
    slug: "business-admin",
    title: "Business Administration",
    shortTitle: "Business Admin",
    description:
      "Develop essential business skills and leadership qualities for success in the corporate and nonprofit sectors.",
    icon: Briefcase,
    color: "primary",
    specializations: [
      "Accountancy",
      "Project Management",
      "NGO Management",
    ],
    overview:
      "The Business Administration program offers a comprehensive education in core business principles and specialized management skills. Students gain practical experience in accounting, project leadership, human resources, and nonprofit management.",
  },
  {
    id: "technology",
    slug: "technology",
    title: "Technology",
    shortTitle: "Technology",
    description:
      "Specialized training in biomedical equipment maintenance and healthcare technology solutions.",
    icon: Cpu,
    color: "secondary",
    specializations: [
      "Maintenance of Biomedical Equipment",
      "Healthcare Technology Systems",
      "Medical Device Engineering",
      "Technical Support & Troubleshooting",
    ],
    overview:
      "Our Technology program focuses on the critical intersection of healthcare and technology, training students in the maintenance and management of biomedical equipment essential for modern healthcare delivery.",
  },
  {
    id: "agric-business",
    slug: "agric-business",
    title: "Agric Business",
    shortTitle: "Agric Business",
    description:
      "Innovative agricultural education combining business acumen with sustainable farming practices.",
    icon: Sprout,
    color: "primary",
    specializations: [
      "Fisheries Management",
      "Aquaculture",
      "Agricultural Business Technics",
      "Sustainable Farming Practices",
    ],
    overview:
      "The Agric Business program prepares students for careers in modern agriculture, fisheries, and aquaculture. Learn sustainable practices, business management, and innovative techniques to drive agricultural success.",
  },
];

export function getProgramBySlug(slug: string): Program | undefined {
  return programs.find((program) => program.slug === slug);
}

export function getAllProgramSlugs(): string[] {
  return programs.map((program) => program.slug);
}
