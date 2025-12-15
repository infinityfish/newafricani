import React from "react";
import Link from "next/link";
import { Card, CardHeader, CardContent } from "./Card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProgramCardProps {
  title: string;
  description: string;
  specializations: string[];
  icon: LucideIcon;
  href: string;
  color?: "primary" | "secondary";
}

export function ProgramCard({
  title,
  description,
  specializations,
  icon: Icon,
  href,
  color = "primary",
}: ProgramCardProps) {
  const colorStyles = {
    primary: "text-[#0052FF] bg-blue-50",
    secondary: "text-[#8B2C8B] bg-purple-50",
  };

  return (
    <Link href={href}>
      <Card hover className="h-full transition-all duration-300 group">
        <CardHeader>
          <div
            className={cn(
              "w-14 h-14 rounded-lg flex items-center justify-center mb-4",
              colorStyles[color]
            )}
          >
            <Icon className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0052FF] transition-colors">
            {title}
          </h3>
          <p className="text-gray-600 text-sm">{description}</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="text-sm font-semibold text-gray-700">Specializations:</p>
            <ul className="space-y-1.5">
              {specializations.map((spec, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start">
                  <span className="text-[#0052FF] mr-2 mt-0.5">•</span>
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 text-sm font-semibold text-[#0052FF] group-hover:underline">
            Learn More →
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
