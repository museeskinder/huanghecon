export const coreValues = [
  {
    title: "Quality",
    description:
      "Work in accordance with approved designs, specifications, standards, and client requirements.",
  },
  {
    title: "Safety",
    description:
      "Prioritize employees, subcontractors, clients, visitors, the public, and the surrounding environment.",
  },
  {
    title: "Integrity",
    description: "Conduct business honestly, transparently, and responsibly.",
  },
  {
    title: "Reliability",
    description:
      "Fulfill commitments and respond promptly to project and client requirements.",
  },
  {
    title: "Teamwork",
    description:
      "Encourage cooperation among management, project teams, clients, consultants, and suppliers.",
  },
  {
    title: "Accountability",
    description:
      "Take responsibility for decisions, resources, workmanship, and project performance.",
  },
  {
    title: "Continuous Improvement",
    description:
      "Seek better methods, improved productivity, and stronger technical and managerial capabilities.",
  },
] as const;

export type CoreValue = (typeof coreValues)[number];
