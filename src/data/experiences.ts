export type Experience = {
  id: number;
  type: "work" | "education";
  role: string;
  organization: string;
  location?: string;
  period: string;
  missions: string[];
  technologies: string[];
};

export const experiences: Experience[] = [
  {
    id: 1,
    type: "work",
    role: "DevOps Apprentice (Chargée de missions DevOps)",
    organization: "Safran Helicopter Engines",
    location: "Bordes, France",
    period: "October 2026 – Present",
    missions: [
      "Contributing to the migration of a legacy version-control system to GitLab.",
      "Preparing Git and GitLab training sessions to help the team adopt the new tool.",
      "Writing the GitFlow branching strategy and a state-of-the-art study on Jenkins for CI/CD.",
    ],
    technologies: ["GitLab", "Git", "GitFlow", "Jenkins"],
  },
  {
    id: 2,
    type: "education",
    role: "Master's degree in Cloud & DevOps",
    organization: "Sorbonne University",
    period: "In progress",
    missions: [
      "Team projects on cloud architecture, infrastructure as code and deployment.",
      "Highlights: a hybrid cloud (Proxmox + Azure) and a book search engine deployed on AWS.",
    ],
    technologies: ["Azure", "AWS", "Docker", "Terraform"],
  },
];
