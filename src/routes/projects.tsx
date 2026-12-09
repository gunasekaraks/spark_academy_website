import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";
import { JoinCTA, PageIntro } from "../components/academy";
import { pageHead } from "../lib/academy";

const projects: { id: string; name: string; image?: string }[] = [
  { id: "0q4q2EEtRR8", name: "Mini ATM system" },
  { id: "Gxx6YKxes1M", name: "Smart Dustbin" },
  { id: "R0aRj0MDPoQ", name: "Hotel Room Booking System" },
  { id: "Jftu75qHm4E", name: "Autonomous Firefighting Robot" },
  { id: "OuIawlpoBNc", name: "Supermarket Billing System" },
  { id: "IXiUGqYwIWc", name: "Quiz Game" },
];

export const Route = createFileRoute("/projects")({
  head: () =>
    pageHead("Student Projects", "Watch project demonstrations by Spark Academy students."),
  component: Projects,
});

function Projects() {
  return (
    <>
      <PageIntro
        label="IDEAS INTO ACTION"
        title="Student Projects"
        description="Watch Spark Academy students demonstrate what they built."
      />
      <section className="section">
        <div className="container project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </section>
      <JoinCTA />
    </>
  );
}

function ProjectCard({ id, name, image }: (typeof projects)[number]) {
  const [playing, setPlaying] = useState(false);

  return (
    <article>
      {playing ? (
        <iframe
          className="project-video"
          src={`https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1`}
          title={name}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="project-video project-preview"
          aria-label={`Play ${name}`}
          onClick={() => setPlaying(true)}
        >
          <img src={image ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
          <span aria-hidden="true">
            <Play size={24} />
          </span>
        </button>
      )}
      <div>
        <h2>{name}</h2>
        <a
          className="text-link"
          href={`https://www.youtube.com/watch?v=${id}`}
          aria-label={`Watch ${name} on YouTube`}
          target="_blank"
          rel="noreferrer"
        >
          Watch on YouTube <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  );
}
