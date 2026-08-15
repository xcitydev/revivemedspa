import {
  Droplets,
  FlaskConical,
  Flower2,
  HeartPulse,
  Pill,
  Scale,
  Sparkles,
  Stethoscope,
  Syringe,
  Video,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/lib/services";

const icons: Record<Service["icon"], LucideIcon> = {
  stethoscope: Stethoscope,
  heart: HeartPulse,
  flask: FlaskConical,
  video: Video,
  pill: Pill,
  droplets: Droplets,
  scale: Scale,
  wind: Wind,
  syringe: Syringe,
  sparkles: Sparkles,
  zap: Zap,
  flower: Flower2,
};

export function ServiceIcon({
  icon,
  size = 22,
  className = "",
}: {
  icon: Service["icon"];
  size?: number;
  className?: string;
}) {
  const Icon = icons[icon];
  return <Icon size={size} className={className} aria-hidden />;
}
