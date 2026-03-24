import { useEffect, useRef, useState } from "react";
import { skills } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";

function SkillBar({ name, level }) {
    const [visible, setVisible] = useState(false);
    const barRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.3 }
        );
        if (barRef.current) observer.observe(barRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div className="skill-bar" ref={barRef}>
            <div className="skill-bar__header">
                <span className="skill-bar__name">{name}</span>
                <span className="skill-bar__level">{level}%</span>
            </div>
            <div className="skill-bar__track">
                <div
                    className="skill-bar__fill"
                    style={{ width: visible ? `${level}%` : "0%" }}
                />
            </div>
        </div>
    );
}

export default function Skills() {
    const ref = useScrollReveal();

    return (
        <section id="skills" className="section skills" ref={ref}>
            <div className="section__container">
                <h2 className="section__title">Skills & Expertise</h2>
                <div className="skills__grid">
                    {skills.map((group) => (
                        <div className="skills__category" key={group.category}>
                            <div className="skills__category-header">
                                <span className="skills__category-icon">{group.icon}</span>
                                <h3 className="skills__category-title">{group.category}</h3>
                            </div>
                            <div className="skills__list">
                                {group.items.map((skill) => (
                                    <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
