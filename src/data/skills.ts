export type SkillGroup = {
  emoji: string;
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    emoji: "☁️",
    title: "Cloud Platforms",
    skills: ["Azure", "AWS EC2", "Proxmox"],
  },
  {
    emoji: "🐳",
    title: "Containers & Orchestration",
    skills: ["Docker", "Docker Compose", "Kubernetes"],
  },
  {
    emoji: "⚙️",
    title: "DevOps & Automation",
    skills: [
      "Git",
      "GitLab",
      "GitHub",
      "GitHub Actions",
      "GitFlow",
      "Terraform",
      "Ansible",
      "Nginx",
    ],
  },
  {
    emoji: "🖥️",
    title: "Operating Systems",
    skills: ["Linux", "WSL", "Bash"],
  },
  {
    emoji: "💻",
    title: "Programming",
    skills: ["Python", "Java", "C", "TypeScript", "JavaScript"],
  },
  {
    emoji: "🌸",
    title: "Web",
    skills: ["Next.js", "React", "Tailwind CSS", "FastAPI", "Vue.js", "Flask"],
  },
  {
    emoji: "🌐",
    title: "Networking",
    skills: ["TCP/IP", "DNS", "HTTP", "LAN/WAN", "BGP", "OSPF"],
  },
  {
    emoji: "🗄️",
    title: "Databases",
    skills: ["PostgreSQL"],
  },
];
