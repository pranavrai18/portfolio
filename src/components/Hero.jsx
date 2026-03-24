import { personalInfo } from "../data/portfolioData";
import { useTypingEffect } from "../hooks/useTypingEffect";
import ParticleBackground from "./ParticleBackground";

export default function Hero() {
    const typedRole = useTypingEffect(personalInfo.roles, 90, 50, 2000);

    const scrollTo = (id) => {
        const el = document.querySelector(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section id="home" className="hero">
            <ParticleBackground />
            <div className="hero__content">
                <p className="hero__greeting">Hello, I'm</p>
                <h1 className="hero__name">{personalInfo.name}</h1>
                <div className="hero__role-wrapper">
                    <span className="hero__role">{typedRole}</span>
                    <span className="hero__cursor">|</span>
                </div>
                <p className="hero__tagline">{personalInfo.tagline}</p>
                <div className="hero__cta">
                    <button className="btn btn--primary" onClick={() => scrollTo("#projects")}>
                        View Projects
                    </button>
                    <button className="btn btn--outline" onClick={() => scrollTo("#contact")}>
                        Contact Me
                    </button>
                </div>
            </div>
            <div className="hero__scroll-indicator">
                <div className="hero__scroll-mouse">
                    <div className="hero__scroll-wheel"></div>
                </div>
            </div>
        </section>
    );
}
