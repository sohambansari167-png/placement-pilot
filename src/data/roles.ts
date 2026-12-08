import type { CareerRole } from "../types";

export const careerRoles: CareerRole[] = [
  {
    id: "software-developer",
    title: "Software Developer",
    category: "Software",
    description: "Build reliable applications and solve problems with code.",
    skills: [
      { name: "Data structures", level: "advanced" },
      { name: "Problem solving", level: "advanced" },
      { name: "Object-oriented programming", level: "intermediate" },
      { name: "SQL", level: "intermediate" },
      { name: "Git", level: "foundation" },
    ],
    assessment: {
      durationMinutes: 30,
      questionCount: 18,
      focusAreas: ["Data structures", "Problem solving", "Object-oriented programming"],
    },
  },
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    category: "Software",
    description: "Create accessible, responsive experiences for the web.",
    skills: [
      { name: "HTML & CSS", level: "advanced" },
      { name: "JavaScript", level: "advanced" },
      { name: "React", level: "intermediate" },
      { name: "Accessibility", level: "intermediate" },
      { name: "Git", level: "foundation" },
    ],
    assessment: {
      durationMinutes: 25,
      questionCount: 15,
      focusAreas: ["HTML & CSS", "JavaScript", "Accessibility"],
    },
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    category: "Software",
    description: "Design APIs, data models, and dependable services.",
    skills: [
      { name: "API design", level: "advanced" },
      { name: "Databases", level: "advanced" },
      { name: "Programming fundamentals", level: "intermediate" },
      { name: "Cloud basics", level: "foundation" },
      { name: "Testing", level: "intermediate" },
    ],
    assessment: {
      durationMinutes: 30,
      questionCount: 18,
      focusAreas: ["API design", "Databases", "Testing"],
    },
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    category: "Data",
    description: "Turn complex datasets into clear, useful decisions.",
    skills: [
      { name: "SQL", level: "advanced" },
      { name: "Statistics", level: "intermediate" },
      { name: "Python", level: "intermediate" },
      { name: "Data visualization", level: "intermediate" },
      { name: "Spreadsheets", level: "foundation" },
    ],
    assessment: {
      durationMinutes: 25,
      questionCount: 15,
      focusAreas: ["SQL", "Statistics", "Data visualization"],
    },
  },
  {
    id: "embedded-systems-engineer",
    title: "Embedded Systems Engineer",
    category: "Electronics",
    description: "Connect hardware and software in real-time systems.",
    skills: [
      { name: "C/C++", level: "advanced" },
      { name: "Microcontrollers", level: "advanced" },
      { name: "Digital electronics", level: "intermediate" },
      { name: "Communication protocols", level: "intermediate" },
      { name: "Debugging", level: "foundation" },
    ],
    assessment: {
      durationMinutes: 30,
      questionCount: 16,
      focusAreas: ["C/C++", "Microcontrollers", "Communication protocols"],
    },
  },
  {
    id: "mechanical-design-engineer",
    title: "Mechanical Design Engineer",
    category: "Mechanical",
    description: "Translate engineering requirements into manufacturable designs.",
    skills: [
      { name: "CAD", level: "advanced" },
      { name: "Engineering drawing", level: "advanced" },
      { name: "Materials", level: "intermediate" },
      { name: "Manufacturing processes", level: "intermediate" },
      { name: "GD&T", level: "foundation" },
    ],
    assessment: {
      durationMinutes: 30,
      questionCount: 16,
      focusAreas: ["CAD", "Engineering drawing", "Materials and manufacturing"],
    },
  },
];
