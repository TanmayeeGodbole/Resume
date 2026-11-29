"use client";
import { useState } from "react";
import { projects } from "../data/projects";

const filters = ["all", "analytics", "engineering"];

export default function ProjectList() {
  const [filter, setFilter] = useState("all");
  const shown = projects.filter(p => filter === "all" || p.type === filter);
  return (
    <>
      <div className="tabs" role="group" aria-label="Filter projects">
        {filters.map(f => (
          <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <ul className="projects">
        {shown.map(p => (
          <li className="project" key={p.title}>
            <div><h3>{p.title}</h3><span className="stack">{p.stack}</span></div>
            <div><p>{p.desc}</p><a href={p.link}>View project</a></div>
          </li>
        ))}
      </ul>
    </>
  );
}
