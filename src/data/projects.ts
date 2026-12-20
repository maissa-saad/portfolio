export type Project = {
  id: number;
  emoji: string;
  title: string;
  year: number;
  team?: string;
  description: string;
  challenge: string;
  solution: string;
  technologies: string[];
  skills: string[];
};

export const projects: Project[] = [
  {
    id: 8,
    emoji: "📚",
    title: "Marque-page: Book Search & Recommendation Engine",
    year: 2026,
    team: "Team of 2 · I handled the data, PostgreSQL, search algorithms and AWS deployment",

    description:
      "Web application to search and discover books from a Project Gutenberg corpus of 1,678 books (10,000+ words each), with keyword search, regular-expression search and book recommendations.",

    challenge:
      "Search a large text corpus quickly, rank books by relevance and recommend similar ones, while keeping the whole stack easy to deploy.",

    solution:
      "Built the data pipeline, the PostgreSQL schema and an inverted index. Implemented KMP matching, a Jaccard similarity graph between books and PageRank to rank them. The app (FastAPI API and Vue.js interface) is containerized with Docker Compose, served behind Nginx on AWS EC2 and tested with Pytest and benchmarks.",

    technologies: [
      "Python",
      "FastAPI",
      "Vue.js",
      "PostgreSQL",
      "Docker Compose",
      "Nginx",
      "AWS EC2",
      "GitHub Actions",
    ],

    skills: [
      "Algorithm Design",
      "Database Design",
      "Information Retrieval",
      "Deployment",
      "Benchmarking",
      "Team Collaboration",
    ],
  },

  {
    id: 9,
    emoji: "☁️",
    title: "Hybrid Cloud Infrastructure",
    year: 2026,
    team: "Team of 3 · I handled the Azure part and the written case study",

    description:
      "Design of a hybrid cloud combining a private cloud built with Proxmox on school servers (reached through a VPN) and Microsoft Azure as the public cloud.",

    challenge:
      "Combine a private and a public cloud into one coherent, automated infrastructure that the team can build and present as a working mock-up.",

    solution:
      "Split the work across the private cloud (Proxmox), the public cloud (Azure) and infrastructure automation with Terraform. I built the Azure side and wrote the case study explaining the architecture and the technical choices.",

    technologies: [
      "Proxmox",
      "Azure",
      "Terraform",
      "OpenVPN",
    ],

    skills: [
      "Cloud Architecture",
      "Hybrid Cloud",
      "Infrastructure as Code",
      "Technical Writing",
      "Team Collaboration",
    ],
  },

  {
    id: 1,
    emoji: "🐳",
    title: "Containerized Web Platform",
    year: 2026,

    description:
      "Deployment of a complete web application using Docker, Kubernetes and CI/CD automation.",

    challenge:
      "Deploy a scalable application while automating the delivery pipeline.",

    solution:
      "Designed a containerized architecture using Docker, Kubernetes and GitHub Actions.",

    technologies: [
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "NGINX",
    ],

    skills: [
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Team Leadership",
      "Project Management",
    ],
  },

  {
    id: 2,
    emoji: "🌐",
    title: "EdgeYAFS Simulation",
    year: 2025,

    description:
      "Simulation of service placement in Edge–Fog–Cloud environments using YAFS.",

    challenge:
      "Reduce latency while optimizing energy consumption.",

    solution:
      "Implemented adaptive placement algorithms and compared deployment strategies.",

    technologies: [
      "Python",
      "YAFS",
      "NetworkX",
    ],

    skills: [
      "Cloud",
      "Edge Computing",
      "Simulation",
      "Optimization",
    ],
  },

  {
    id: 6,
    emoji: "🖼️",
    title: "QuadTree Image Compression",
    year: 2025,

    description:
      "Development of an image compression codec using QuadTree structures to encode and decode grayscale PGM images into a custom binary QTC format.",

    challenge:
      "Design an efficient compression algorithm capable of reducing image size while managing recursive data structures and binary file formats.",

    solution:
      "Implemented a QuadTree-based codec in C with image segmentation, compression, decompression, filtering and reconstruction capabilities.",

    technologies: [
      "C",
      "QuadTree",
      "Data Structures",
      "Binary File Processing",
      "Makefile",
    ],

    skills: [
      "Algorithm Design",
      "Memory Management",
      "Low-Level Programming",
      "Data Structures",
      "Software Engineering",
    ],
  },

  {
    id: 7,
    emoji: "🎒",
    title: "Backpack Hero",
    year: 2025,

    description:
      "Implementation of a simplified rogue-like game inspired by Backpack Hero. The project focuses on object-oriented design, turn-based combat and inventory management with interactive equipment.",

    challenge:
      "Design a complex game system with multiple interacting entities while applying object-oriented programming principles.",

    solution:
      "Developed a modular architecture using Java, MVC pattern and object-oriented concepts to manage characters, equipment, combat mechanics and inventory interactions.",

    technologies: [
      "Java",
      "Object-Oriented Programming",
      "MVC",
      "GUI",
    ],

    skills: [
      "Software Design",
      "Object-Oriented Programming",
      "Algorithmic Thinking",
      "Application Architecture",
    ],
  },

  {
    id: 3,
    emoji: "🛠️",
    title: "TPC Compiler",
    year: 2024,

    description:
      "Development of a compiler for the TPC programming language, including lexical and syntax analysis, semantic verification and assembly code generation.",

    challenge:
      "Build a complete compilation pipeline capable of analyzing source code, validating semantics and translating programs into assembly instructions.",

    solution:
      "Implemented a compiler using Flex and Bison with symbol table management, abstract syntax tree traversal and x86-64 assembly generation.",

    technologies: [
      "C",
      "Flex",
      "Bison",
      "Assembly",
      "Compiler Design",
    ],

    skills: [
      "Language Processing",
      "Semantic Analysis",
      "Code Generation",
      "Memory Management",
      "Low-Level Programming",
    ],
  },

  {
    id: 4,
    emoji: "🌲",
    title: "Cascadia Board Game",
    year: 2024,

    description:
      "Implementation of the Cascadia board game in Java with multiple game modes, graphical interface and scalable architecture supporting different tile systems.",

    challenge:
      "Design a maintainable game architecture capable of handling complex rules, multiple gameplay modes and evolving features.",

    solution:
      "Developed a modular Java application using object-oriented design principles, interfaces and MVC-inspired architecture to separate game logic, data management and user interfaces.",

    technologies: [
      "Java",
      "Object-Oriented Programming",
      "MVC Architecture",
      "Java GUI",
      "Data Structures",
    ],

    skills: [
      "Software Architecture",
      "Design Patterns",
      "Object-Oriented Design",
      "Team Collaboration",
      "Problem Solving",
    ],
  },

  {
    id: 5,
    emoji: "🗄️",
    title: "Database Web Application",
    year: 2023,

    description:
      "Design and development of a web application backed by a PostgreSQL database, covering database modeling, implementation and user interaction.",

    challenge:
      "Design a structured database from a client specification and build an application able to interact efficiently with stored data.",

    solution:
      "Created an entity-relationship model, implemented the relational database in PostgreSQL and developed a Flask application connected through psycopg2.",

    technologies: [
      "PostgreSQL",
      "Python",
      "Flask",
      "SQL",
      "psycopg2",
    ],

    skills: [
      "Database Design",
      "SQL Querying",
      "Backend Development",
      "Data Modeling",
      "Web Application Development",
    ],
  },
];
