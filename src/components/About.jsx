import { aboutText, personalInfo } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import profileImg from "../assets/me.jpeg";

export default function About() {
    const ref = useScrollReveal();

    return (
        <section id="about" className="section about" ref={ref}>
            <div className="section__container">
                <h2 className="section__title">About Me</h2>
                <div className="about__grid">
                    <div className="about__text">
                        <p className="about__description">{aboutText}</p>
                        <div className="about__highlights">
                            <div className="about__highlight-item">
                                <span className="about__highlight-icon">🎯</span>
                                <span>Problem Solver</span>
                            </div>
                            <div className="about__highlight-item">
                                <span className="about__highlight-icon">🤖</span>
                                <span>AI Enthusiast</span>
                            </div>
                            <div className="about__highlight-item">
                                <span className="about__highlight-icon">🌐</span>
                                <span>Full-Stack Dev</span>
                            </div>
                            <div className="about__highlight-item">
                                <span className="about__highlight-icon">⚡</span>
                                <span>Fast Learner</span>
                            </div>
                        </div>
                        <a
                            href={personalInfo.resumeLink}
                            className="btn btn--primary"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            📄 Download Resume
                        </a>
                    </div>
                    <div className="about__image-wrapper">
                        <div className="about__image-card">
                            <img src={profileImg} alt={`${personalInfo.name}'s profile`} className="about__image" />
                            <div className="about__image-border"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
