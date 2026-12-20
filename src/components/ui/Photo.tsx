"use client";
import Image from "next/image";
import { useState } from "react";
import {
  Building2,
  Globe,
  HardHat,
  HeartPulse,
  Factory,
  Truck,
  Warehouse,
  Wrench,
  Utensils,
  GraduationCap,
  FileBadge,
  UserRound,
  Newspaper,
} from "lucide-react";
export default function Photo({
  src,
  alt,
  contain = false,
}: {
  src: string;
  alt: string;
  contain?: boolean;
}) {
  const [failed, set] = useState("");
  const kind = (src + " " + alt).toLowerCase();
  const Icon = kind.includes("drivers")
    ? Truck
    : kind.includes("logistics")
      ? Warehouse
      : kind.includes("technicians")
        ? Wrench
        : kind.includes("destination")
          ? Globe
          : /team\/|mirza/.test(kind)
            ? UserRound
            : kind.includes("licence")
              ? FileBadge
              : kind.includes("training")
                ? GraduationCap
                : kind.includes("construction")
                  ? HardHat
                  : kind.includes("industrial")
                    ? Factory
                    : kind.includes("hospitality")
                      ? Utensils
                      : kind.includes("healthcare")
                        ? HeartPulse
                        : kind.includes("banner")
                          ? Building2
                          : Newspaper;
  return src && failed !== src ? (
    <Image
      fill
      sizes="(max-width:768px) 95vw, 42vw"
      className={contain ? "object-contain" : "object-cover"}
      src={src}
      alt={alt}
      onError={() => set(src)}
    />
  ) : (
    <div
      role="img"
      aria-label={alt}
      className="absolute inset-0 grid place-items-center bg-linear-to-br from-brand-50 via-brand-100 to-brand-300 text-brand-600 overflow-hidden"
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-20"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        {Array.from({ length: 23 }, (_, i) => (
          <path
            key={i}
            d={`M-10 ${90 + i * 10} Q180 ${400 - i * 8} 420 ${i * 14}`}
            fill="none"
            stroke="currentColor"
          />
        ))}
      </svg>
      <Icon className="size-1/3 relative" strokeWidth={1.2} />
    </div>
  );
}
