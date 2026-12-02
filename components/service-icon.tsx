import {
  Boxes,
  LayoutDashboard,
  Monitor,
  Rocket,
  Sparkles,
  TrendingUp,
  Workflow,
  type LucideIcon
} from "lucide-react";
import type { Service } from "@/lib/services";

const iconMap: Record<Service["icon"], LucideIcon> = {
  monitor: Monitor,
  boxes: Boxes,
  sparkles: Sparkles,
  layout: LayoutDashboard,
  workflow: Workflow,
  rocket: Rocket,
  trending: TrendingUp
};

export function ServiceIcon({
  icon,
  size = 19,
  className
}: {
  icon: Service["icon"];
  size?: number;
  className?: string;
}) {
  const Icon = iconMap[icon];
  return <Icon size={size} strokeWidth={1.55} className={className} aria-hidden="true" />;
}
