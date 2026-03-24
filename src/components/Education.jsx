import { education } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Education() {
    const ref = useScrollReveal();

    return (
        <section id="education" className="section education" ref={ref}>
            <div className="section__container">
                <h2 className="section__title">Education</h2>
                <div className="education__grid">
                    {education.map((edu, i) => (
                        <div className="edu-card" key={i}>
                            <div className="edu-card__header">
                                <h3 className="edu-card__degree">{edu.degree}</h3>
                                <span className="edu-card__duration">{edu.duration}</span>
                            </div>
                            <p className="edu-card__institution">{edu.institution}</p>

                            <div className="edu-card__section">
                                <h4 className="edu-card__label">Relevant Coursework</h4>
                                <div className="edu-card__tags">
                                    {edu.coursework.map((c) => (
                                        <span className="edu-card__tag" key={c}>{c}</span>
                                    ))}
                                </div>
                            </div>

                            {edu.achievements && edu.achievements.length > 0 && (
                                <div className="edu-card__section">
                                    <h4 className="edu-card__label">Achievements</h4>
                                    <ul className="edu-card__achievements">
                                        {edu.achievements.map((a) => (
                                            <li key={a}>{a}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
