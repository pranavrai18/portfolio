import { useState, useMemo } from "react";
import { projects } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Projects() {
    const ref = useScrollReveal();
    const [activeFilter, setActiveFilter] = useState("All");

    const categories = useMemo(() => {
        const cats = new Set(projects.map((p) => p.category));
        return ["All", ...cats];
    }, []);

    const filtered = activeFilter === "All"
        ? projects
        : projects.filter((p) => p.category === activeFilter);

    return (
        <section id="projects" className="section projects" ref={ref}>
            <div className="section__container">
                <h2 className="section__title">Featured Projects</h2>

                <div className="projects__filters">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`projects__filter-btn ${activeFilter === cat ? "projects__filter-btn--active" : ""}`}
                            onClick={() => setActiveFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="projects__grid">
                    {filtered.map((project) => (
                        <div
                            className={`project-card ${project.featured ? "project-card--featured" : ""}`}
                            key={project.id}
                        >
                            {project.featured && <span className="project-card__badge">⭐ Featured</span>}
                            <h3 className="project-card__title">{project.title}</h3>
                            <p className="project-card__description">{project.description}</p>
                            <div className="project-card__tech">
                                {project.techStack.map((tech) => (
                                    <span className="project-card__tech-tag" key={tech}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                            <div className="project-card__links">
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-card__link"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.42-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                                    </svg>
                                    GitHub
                                </a>
                                {project.liveDemo && (
                                    <a
                                        href={project.liveDemo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-card__link project-card__link--demo"
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                                        </svg>
                                        Live Demo
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
