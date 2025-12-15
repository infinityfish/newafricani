import React from "react";
import { cn } from "@/lib/utils";

export interface HeroProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}

export function Hero({
  children,
  variant = "primary",
  className,
  ...props
}: HeroProps) {
  const variants = {
    primary: "bg-gradient-to-br from-[#0052FF] to-[#0066DD]",
    secondary: "bg-gradient-to-br from-[#8B2C8B] to-[#AA3CAA]",
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden text-white",
        variants[variant],
        className
      )}
      {...props}
    >
      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
        {children}
      </div>
    </div>
  );
}

export function HeroContent({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("py-20 md:py-28 lg:py-36", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function HeroTitle({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h1
      className={cn(
        "text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight",
        className
      )}
      {...props}
    >
      {children}
    </h1>
  );
}

export function HeroDescription({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "text-lg md:text-xl lg:text-2xl mb-8 text-white/90 max-w-3xl",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}

export function HeroActions({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col sm:flex-row gap-4", className)}
      {...props}
    >
      {children}
    </div>
  );
}
