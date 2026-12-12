import {
  BadgeCheck,
  Briefcase,
  Building2,
  Compass,
  Gavel,
  Handshake,
  Landmark,
  Lightbulb,
  LockKeyhole,
  MessagesSquare,
  Plane,
  Receipt,
  Scale,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  badge: BadgeCheck,
  briefcase: Briefcase,
  building: Building2,
  compass: Compass,
  gavel: Gavel,
  handshake: Handshake,
  landmark: Landmark,
  lightbulb: Lightbulb,
  lock: LockKeyhole,
  messages: MessagesSquare,
  plane: Plane,
  receipt: Receipt,
  scale: Scale,
  shield: ShieldCheck,
  users: Users,
};

export function iconFor(name?: string): LucideIcon {
  return (name && icons[name]) || Scale;
}
