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
  className = "h-[18px] w-[18px]",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] ?? Stethoscope;
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
}

