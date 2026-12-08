export interface SkillRequirement {
  name: string;
  level: "foundation" | "intermediate" | "advanced";
}

export interface AssessmentConfiguration {
  durationMinutes: number;
  questionCount: number;
  focusAreas: string[];
}

export interface CareerRole {
  id: string;
  title: string;
  category: string;
  description: string;
  skills: SkillRequirement[];
  assessment: AssessmentConfiguration;
}

export type NavigationIcon = "layout" | "compass" | "clipboard" | "map" | "messages" | "chart";

export interface NavigationItem {
  id: string;
  label: string;
  icon: NavigationIcon;
  description: string;
}

export type MetricIcon = "target" | "layers" | "flame" | "message";

export interface DemoMetric {
  label: string;
  value: string;
  change: string;
  trend: "up" | "steady";
  icon: MetricIcon;
}
