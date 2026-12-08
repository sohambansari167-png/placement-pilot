import type { DemoMetric } from "../types";

export const demoMetrics: DemoMetric[] = [
  { label: "Readiness score", value: "72", change: "+8 this month", trend: "up", icon: "target" },
  { label: "Skills in progress", value: "06", change: "Across 2 pathways", trend: "steady", icon: "layers" },
  { label: "Learning streak", value: "12 days", change: "Your best: 18 days", trend: "up", icon: "flame" },
  { label: "Practice sessions", value: "08", change: "2 this week", trend: "steady", icon: "message" },
];

export const weeklyProgress = [
  { day: "Mon", hours: 1.2 },
  { day: "Tue", hours: 2.4 },
  { day: "Wed", hours: 1.8 },
  { day: "Thu", hours: 3.1 },
  { day: "Fri", hours: 2.2 },
  { day: "Sat", hours: 3.8 },
  { day: "Sun", hours: 2.7 },
];

export const skillReadiness = [
  { skill: "Problem solving", value: 78 },
  { skill: "JavaScript", value: 64 },
  { skill: "Data structures", value: 52 },
  { skill: "Communication", value: 82 },
];

export const nextSteps = [
  { title: "Array patterns: two pointers", detail: "Problem solving · 25 min", done: false },
  { title: "Build a responsive dashboard", detail: "Frontend foundations · 40 min", done: false },
  { title: "Review your weekly progress", detail: "Reflection · 10 min", done: true },
];
