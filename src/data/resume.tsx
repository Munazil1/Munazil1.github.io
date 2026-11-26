import { Icons } from "@/components/icons";
import { House, Library, FileText } from "lucide-react";
import { Python } from "@/components/ui/svgs/python";
import { Typescript } from "@/components/ui/svgs/typescript";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";

// All site content lives in this file. Edit it, commit, and GitHub Actions redeploys the site.
export const DATA = {
  name: "Munazil V - Machine Learning Engineer",
  initials: "MV",
  url: "https://munazil1.github.io",
  location: "Dubai, UAE",
  locationLink: "https://www.google.com/maps/place/Dubai",
  description:
    "Machine Learning Engineer building production AI: LLM and agent workflows, document AI and OCR, and the cloud systems that run them.",
  summary:
    "I build AI systems that companies run in production, and the backend and cloud work around them.\n\nI'm a Machine Learning Developer at [Pure Magic IT Services](/#work) in Dubai and the lead engineer on our two-person AI team, where I lead Dexter AI, the company's line of AI SaaS products for UAE clients. I work end to end: scoping with clients, system design, FastAPI and React builds, LLM and OCR integration, and Azure and AWS deployment.\n\nBefore that I was a research intern at [DRDO](/#work), building offline multimodal image search for maritime surveillance. I have a [B.E. in AI & ML](/#education) and a paper at PRAVARTANA'24 (IEEE Bangalore Section).",
  avatarUrl: "/me.jpg",
  ogImage: "/og_image.png",
  sections: {
    about: { order: 1, enabled: true, heading: "About" },
    work: { order: 2, enabled: true, heading: "Work Experience", presentLabel: "Present" },
    education: { order: 3, enabled: true, heading: "Education" },
    skills: { order: 4, enabled: true, heading: "Skills" },
    projects: {
      order: 5, enabled: true,
      label: "Projects",
      heading: "Things I've built",
      text: "Production AI systems I designed and shipped. Each one links to a short case study.",
    },
    hackathons: {
      order: 6, enabled: true,
      label: "Research",
      heading: "Research and publications",
      text: "Work from my research internship and undergraduate studies.",
    },
    photos: {
      order: 7, enabled: false,
      heading: "Photos",
    },
    contact: {
      order: 8, enabled: true,
      label: "Contact",
      heading: "Get in touch",
      text: "Want to talk about an AI project? Email me and I'll reply as soon as I can.",
    },
  },
  photos: [],
  skills: [
    { name: "Python", icon: Python },
    { name: "PyTorch" },
    { name: "LLMs" },
    { name: "RAG" },
    { name: "AI Agents" },
    { name: "LangChain" },
    { name: "LangGraph" },
    { name: "MCP" },
    { name: "OCR / Document AI" },
    { name: "FastAPI" },
    { name: "TypeScript", icon: Typescript },
    { name: "React", icon: ReactLight },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Docker", icon: Docker },
    { name: "Microsoft Azure" },
    { name: "AWS" },
    { name: "GitHub Actions" },
  ],
  navbar: [
    { href: "/", icon: House, label: "Home" },
    { href: "/blog", icon: Library, label: "Case Studies" },
    { href: "/resume.pdf", icon: FileText, label: "Resume" },
  ],
  contact: {
    email: "munazilv1@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Munazil1",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/munazil-v",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:munazilv1@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Pure Magic IT Services",
      href: "",
      badges: [],
      location: "Dubai, UAE (Remote)",
      title: "Machine Learning Developer",
      logoUrl: "/logos/puremagic.svg",
      start: "August 2025",
      end: undefined,
      description:
        "Lead engineer on a two-person AI team for Dexter AI, the company's line of production AI SaaS for UAE clients. Built KYC identity verification (DocFoundry), a receipt OCR system that processed AED 20M+ in receipts, an agentic LLM ranking pipeline (WorkTrack), and a change data capture pipeline that replicates a 370-table ERP database to AWS, now live in production.",
    },
    {
      company: "Centre for Air Borne Systems (CABS), DRDO",
      href: "https://www.drdo.gov.in",
      badges: [],
      location: "Bengaluru, India",
      title: "AI & ML Research Intern",
      logoUrl: "/logos/drdo.svg",
      start: "April 2025",
      end: "July 2025",
      description:
        "Built a multimodal semantic image search system (CLIP, PyTorch) for maritime surveillance, with embedding pipelines, vector search and re-ranking. Feature fusion and WordNet query expansion improved query-image matching by 15%. Runs fully offline on air-gapped machines.",
    },
  ],
  education: [
    {
      school: "Visvesvaraya Technological University (SEACET)",
      href: "https://vtu.ac.in",
      degree: "B.E., Artificial Intelligence and Machine Learning",
      logoUrl: "/logos/vtu.svg",
      start: "2021",
      end: "2025",
    },
  ],
  projects: [
    {
      title: "Dexter Plus ERP replication (AWS)",
      href: "/blog/dexter-plus-aws-replication",
      dates: "Pure Magic IT Services · 2026",
      active: true,
      description:
        "One-way change data capture pipeline from the ERP's PostgreSQL database (370 tables) to a private AWS RDS replica for disaster recovery. Live in production, with about 0.1-second sync lag and zero data loss in a simulated outage.",
      technologies: ["AWS Lambda", "SQS FIFO", "API Gateway", "Amazon RDS", "PostgreSQL", "CloudWatch", "IAM"],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "Receipt OCR",
      href: "/blog/receipt-ocr",
      dates: "Pure Magic IT Services · Dexter AI",
      active: true,
      description:
        "Finds and reads several receipts in a single photo using Azure layout analysis, with GPT turning the extracted fields into structured JSON. Deployed for a paying client and processed AED 20M+ in receipts.",
      technologies: ["Python", "FastAPI", "Azure Document Intelligence", "GPT", "PostgreSQL", "Celery", "React"],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "WorkTrack",
      href: "/blog/worktrack",
      dates: "Pure Magic IT Services · Dexter AI",
      active: true,
      description:
        "Event-staffing platform with an agentic AI ranking pipeline: rule-based pre-filter, LLM ranking and immutable decision snapshots across 60+ REST endpoints. Cut a 3-hour staffing workflow to under 10 seconds.",
      technologies: ["Python", "FastAPI", "OpenAI", "PostgreSQL", "React", "TypeScript", "Azure"],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "DocFoundry",
      href: "/blog/docfoundry",
      dates: "Pure Magic IT Services · Dexter AI",
      active: true,
      description:
        "KYC identity verification SaaS: Azure Document Intelligence OCR and InsightFace face matching on a multi-tenant FastAPI backend with 4-role access control and 85% test coverage. Deployed for 2 client organizations.",
      technologies: ["Python", "FastAPI", "Azure Document Intelligence", "InsightFace", "PostgreSQL", "Docker", "GitHub Actions"],
      links: [],
      image: "",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "Semantic image search for maritime surveillance",
      dates: "April - July 2025",
      location: "Centre for Air Borne Systems (CABS), DRDO, Bengaluru",
      description:
        "Analysts needed to find surveillance images by describing them in plain language, but a standard CLIP model handled maritime terms poorly. I built a CLIP and PyTorch search system with embedding pipelines, vector search and re-ranking; feature fusion and WordNet query expansion improved query-image matching by 15% over the CLIP baseline. It runs fully offline.",
      image: "/logos/drdo.svg",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Munazil1/maritime-clip-search",
        },
      ],
    },
    {
      title: "Voice-Based Email for Visually Impaired People",
      dates: "December 2024",
      location: "PRAVARTANA'24, IEEE Bangalore Section",
      description:
        "Paper presenting a voice-controlled email client that lets visually impaired users compose, read, send and reply to email using only spoken commands, built with speech recognition and text-to-speech.",
      image: "/logos/ieee.svg",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Munazil1/voice-enabled-email-for-blind-people",
        },
      ],
    },
  ],
} as const;
