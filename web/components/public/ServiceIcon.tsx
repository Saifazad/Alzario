import {
  Building2,
  HardHat,
  Trees,
  Sofa,
  CookingPot,
  Layers,
  Droplets,
  KeyRound,
  PencilRuler,
  Hammer,
  Wrench,
  Handshake,
  Ruler,
  Paintbrush,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  Building2,
  HardHat,
  Trees,
  Sofa,
  CookingPot,
  Layers,
  Droplets,
  KeyRound,
  PencilRuler,
  Hammer,
  Wrench,
  Handshake,
  Ruler,
  Paintbrush,
};

export default function ServiceIcon({
  name,
  size = 24,
  className,
}: {
  name?: string | null;
  size?: number;
  className?: string;
}) {
  const Icon = (name && MAP[name]) || Building2;
  return <Icon size={size} className={className} />;
}
