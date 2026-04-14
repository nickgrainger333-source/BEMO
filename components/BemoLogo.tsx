import Image from "next/image";

interface BemoLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  sm: { width: 88, height: 32 },
  md: { width: 121, height: 44 },
  lg: { width: 165, height: 60 },
  xl: { width: 231, height: 84 },
};

export function BemoLogo({ size = "md", className = "" }: BemoLogoProps) {
  const { width, height } = sizeMap[size];
  return (
    <Image
      src="/bemo-logo.png"
      alt="BeMo"
      width={width}
      height={height}
      className={className}
      priority
    />
  );
}
