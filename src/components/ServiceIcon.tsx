import React from "react";
import {
  Code2,
  Globe,
  Smartphone,
  Palette,
  Bot,
  TrendingUp,
  Sparkles,
  BarChart3,
  Video,
  CloudCog,
  Rocket,
  ShoppingCart,
  Workflow,
  BrainCircuit,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

const iconMap = {
  Code2,
  Globe,
  Smartphone,
  Palette,
  Bot,
  TrendingUp,
  Sparkles,
  BarChart3,
  Video,
  CloudCog,
  Rocket,
  ShoppingCart,
  Workflow,
  BrainCircuit,
};

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  const Icon = iconMap[name] || Code2;
  return <Icon className={className} />;
}
