"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tag: string[];
  gitUrl: string;
  previewUrl: string;
  detailsUrl?: string;
}

const projectsData: Project[] = [
  {
    id: 1,
    title: "RAG AI Search Engine - Khmer Movie Search ",
    description: "A Retrieval-Augmented Generation search system that answers questions about Khmer and Cambodian films.",
    image: "/images/projects/11.png",
    tag: ["All", "Search Engine & IR"],
    gitUrl: "https://github.com/SmeyDV/Khmer-Movie-Search-RAG-Based-Recommendation-System",
    previewUrl: "",
    detailsUrl: "/projects/khmer-movie-search",
  },
  {
    id: 2,
    title: "Bobakfe",
    description: "Coffee ordering website for a coffee shop.",
    image: "/images/projects/2.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/SmeyDV/bobakfe",
    previewUrl: "https://smeydv.github.io/bobakfe/",
  },
  {
    id: 3,
    title: "Dog Gallery",
    description: "Showcase of dog photos.",
    image: "/images/projects/3.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/SmeyDV/dog_gallery",
    previewUrl: "https://smeydv.github.io/dog_gallery/index.html",
  },
  {
    id: 4,
    title: "Let Kicks",
    description: "Shoes selling website",
    image: "/images/projects/4.png",
    tag: ["All", "Web"],
    gitUrl: "/",
    previewUrl: "https://letkick.vercel.app/",
  },
  {
    id: 5,
    title: "khevents",
    description: "Local Events Discovery Platform",
    image: "/images/projects/5.png",
    tag: ["All", "Web"],
    gitUrl: "",
    previewUrl: "",
  },
  {
    id: 6,
    title: "WMS",
    description: "Warehouse Management System from Advanced Database Course",
    image: "/images/projects/6.png",
    tag: ["All", "Database"],
    gitUrl: "",
    previewUrl: "",
  },
  {
    id: 7,
    title: "SISEPP",
    description: "School Managment System for EPP Students in Paragon International University",
    image: "/images/projects/9.png",
    tag: ["All", "Software Engineering"],
    gitUrl: "",
    previewUrl: "",
  },
  {
    id: 8,
    title: "MyCourseList",
    description: "A centralized platform inspired by MyAnimeList that lets students discover, save, and organize lessons and learning materials from colleges and universities across Cambodia.",
    image: "/images/projects/7.png",
    tag: ["All", "Software Engineering"],
    gitUrl: "",
    previewUrl: "",
  },
  {
    id: 9,
    title: "Lohak Khmer Handicraft",
    description: "This is an e-commerce website for a Khmer handicraft community to promote Khmer products.",
    image: "/images/projects/10.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/SmeyDV/lohak",
    previewUrl: "https://smeydv.github.io/lohak/",
  },
  {
    id: 10,
    title: "Tracing System for Cyber Security",
    description: "Traces and analyzes network data to identify the origin of illegal online activity for cybersecurity investigations.",
    image: "/images/projects/8.png",
    tag: ["All", "Network"],
    gitUrl: "",
    previewUrl: "",
  }
];

const ProjectsSection: React.FC = () => {
  const [tag, setTag] = useState<string>("All");
  const ref = useRef<HTMLUListElement>(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag: string) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects">
      <h2 className="text-center text-4xl font-bold text-white mt-4 mb-8 md:mb-12">
        My Projects
      </h2>
      <div className="text-white flex flex-row justify-center items-center gap-2 py-6">
        <ProjectTag
          onClick={() => handleTagChange("All")}
          name="All"
          isSelected={tag === "All"}
        />
        <ProjectTag
          onClick={() => handleTagChange("Web")}
          name="Web"
          isSelected={tag === "Web"}
        />
        <ProjectTag
          onClick={() => handleTagChange("Database")}
          name="Database"
          isSelected={tag === "Database"}
        />
        <ProjectTag
          onClick={() => handleTagChange("Search Engine & IR")}
          name="Search Engine & IR"
          isSelected={tag === "Search Engine & IR"}
        />
        <ProjectTag
          onClick={() => handleTagChange("Software Engineering")}
          name="Software Engineering"
          isSelected={tag === "Software Engineering"}
        />
        <ProjectTag
          onClick={() => handleTagChange("Network")}
          name="Network"
          isSelected={tag === "Network"}
        />
      </div>
      <ul ref={ref} className="grid md:grid-cols-3 gap-8 md:gap-12">
        {filteredProjects.map((project, index) => (
          <motion.li
            key={index}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.4 }}
          >
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
              detailsUrl={project.detailsUrl}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
