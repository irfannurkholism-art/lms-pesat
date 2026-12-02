import { useEffect, useState } from "react";
import { GraduationCap } from "lucide-react";

interface SchoolLogoProps {
  logoUrl?: string;
  schoolName: string;
  size?: "sm" | "md" | "lg";
}

export function SchoolLogo({ logoUrl, schoolName, size = "md" }: SchoolLogoProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [logoUrl]);

  const fallbackDims =
    size === "sm"
      ? "w-9 h-9 rounded-xl"
      : size === "lg"
      ? "w-14 h-14 rounded-2xl"
      : "w-11 h-11 rounded-xl";

  const transparentImgDims =
    size === "sm"
      ? "h-9 w-auto max-w-12"
      : size === "lg"
      ? "h-14 w-auto max-w-20"
      : "h-11 w-auto max-w-14";

  const iconSize = size === "sm" ? 18 : size === "lg" ? 28 : 22;

  if (logoUrl && !imgError) {
    return (
      <img
        src={logoUrl}
        alt={`Logo ${schoolName}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${transparentImgDims} shrink-0 object-contain bg-transparent border-0 rounded-none shadow-none select-none`}
      />
    );
  }

  return (
    <div
      className={`${fallbackDims} shrink-0 bg-gradient-to-br from-emerald-500 to-emerald-700 text-white flex items-center justify-center shadow-sm border border-emerald-400/30`}
      aria-hidden="true"
    >
      <GraduationCap size={iconSize} />
    </div>
  );
}
