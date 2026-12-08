import { ArrowUpRight, Flame, Layers3, MessageSquareText, Target, type LucideIcon } from "lucide-react";
import type { DemoMetric } from "../types";

const iconMap = {
  target: Target,
  layers: Layers3,
  flame: Flame,
  message: MessageSquareText,
} satisfies Record<DemoMetric["icon"], LucideIcon>;

interface StatCardProps {
  metric: DemoMetric;
  index: number;
}

export function StatCard({ metric, index }: StatCardProps) {
  const Icon = iconMap[metric.icon];
  return (
    <article className={`stat-card stat-card-${index}`}>
      <div className="stat-top">
        <div className="stat-icon"><Icon size={18} strokeWidth={1.9} /></div>
      </div>
      <p className="stat-label">{metric.label}</p>
      <div className="stat-value-row">
        <strong className="stat-value">{metric.value}</strong>
        {index === 0 && <span className="stat-unit">/ 100</span>}
      </div>
      <div className={`stat-change ${metric.trend === "up" ? "stat-change-up" : ""}`}>
        {metric.trend === "up" && <ArrowUpRight size={14} />}
        <span>{metric.change}</span>
      </div>
    </article>
  );
}
