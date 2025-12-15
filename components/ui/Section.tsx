import React from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  variant?: "default" | "primary" | "secondary" | "gray";
}

export function Section({
  children,
  variant = "default",
  className,
  ...props
}: SectionProps) {
  const variants = {
    default: "bg-white",
    primary: "bg-[#0052FF] text-white",
    secondary: "bg-[#8B2C8B] text-white",
    gray: "bg-gray-50",
  };

  return (
    <section
      className={cn("py-16 md:py-24", variants[variant], className)}
      {...props}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("text-center mb-12 md:mb-16", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn(
        "text-3xl md:text-4xl lg:text-5xl font-bold mb-4",
        className
      )}
      {...props}
    >
      {children}
    </h2>
  );
}

export function SectionDescription({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "text-lg md:text-xl text-gray-600 max-w-3xl mx-auto",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}
