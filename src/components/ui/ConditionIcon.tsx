import {
  Activity,
  Bone,
  Brain,
  ClipboardCheck,
  Droplets,
  Filter,
  Heart,
  HeartHandshake,
  HeartPulse,
  Scale,
  Scan,
  Shield,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  Thermometer,
  UserCheck,
  Wind,
} from "lucide-react";

const ICON_MAP = {
  Activity,
  Bone,
  Brain,
  ClipboardCheck,
  Droplets,
  Filter,
  Heart,
  HeartHandshake,
  HeartPulse,
  Scale,
  Scan,
  Shield,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  Thermometer,
  UserCheck,
  Wind,
} as const;

export function ConditionIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] ?? Stethoscope;
  return <Icon className={className} aria-hidden="true" />;
}

