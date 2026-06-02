import { ImageWithFallback } from "./ImageWithFallback";
import logoImage from "@/imports/ChatGPT Image 31 de mai. de 2026, 14_18_01.png";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  sm: "h-8",
  md: "h-12",
  lg: "h-16",
  xl: "h-82",
};

export function Logo({ size = "xl", className = "xl" }: LogoProps) {
  return (
    <ImageWithFallback
      src={logoImage}
      alt="VoluntApp"
      className={`${sizeMap[size]} w-auto object-contain ${className}`}
    />
  );
}
