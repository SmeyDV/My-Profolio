import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProjectDetails from "@/components/ProjectDetails";
import type { Metadata } from "next";

const repositoryUrl =
  "https://github.com/SmeyDV/Khmer-Movie-Search-RAG-Based-Recommendation-System";

export const metadata: Metadata = {
  title: "Khmer Movie Search | Reaksmey Rin",
  description:
    "A RAG-based semantic search and recommendation system for Khmer and Cambodian films.",
};

export default function KhmerMovieSearchPage() {
  return (
    <main className="min-h-screen bg-[#121212]">
      <Navbar />
      <ProjectDetails
        number={1}
        title="RAG AI Search Engine — Khmer Movie Search"
        category="Retrieval-Augmented Generation / Semantic Search Architecture"
        image="/images/projects/11.png"
        imageAlt="Khmer Movie Search interface showing semantic search results for Khmer horror movies"
        overview="A Retrieval-Augmented Generation search system that answers natural-language questions about Khmer and Cambodian films. It searches 332 movie documents spanning 1962–2024, retrieves the most relevant passages with semantic embeddings, and produces grounded answers with movie citations."
        techStack={[
          "Python",
          "Streamlit",
          "Sentence Transformers",
          "scikit-learn",
          "DeepSeek API",
          "NumPy",
          "Pandas",
        ]}
        demoText="The project currently runs locally as a Streamlit application. Setup and run instructions are available in the GitHub repository."
        highlights={[
          "Semantic search using 384-dimensional all-MiniLM-L6-v2 embeddings and cosine similarity.",
          "Extractive search works without an API key, with an optional LLM mode for natural-language answers.",
          "Adjustable top-k retrieval and cited source passages with relevance scores.",
          "A structured dataset covering Khmer cinema from the Golden Age to recent releases.",
        ]}
        links={[
          {
            label: "GitHub Repository",
            href: repositoryUrl,
            type: "github",
          },
          {
            label: "Setup & Demo Instructions",
            href: `${repositoryUrl}#quick-start`,
            type: "external",
          },
        ]}
      />
      <Footer />
    </main>
  );
}
