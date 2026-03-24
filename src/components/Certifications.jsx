import { certifications } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Certifications() {
    const ref = useScrollReveal();

    return (
        <section id="certifications" className="section certifications" ref={ref}>
            <div className="section__container">
                <h2 className="section__title">Certifications</h2>
                <div className="certifications__timeline">
                    {certifications.map((cert, i) => (
                        <div className="cert-card" key={i}>
                            <div className="cert-card__icon">{cert.icon}</div>
                            <div className="cert-card__content">
                                <h3 className="cert-card__title">{cert.title}</h3>
                                <p className="cert-card__issuer">{cert.issuer}</p>
                                <span className="cert-card__date">{cert.date}</span>
                            </div>
                            <div className="cert-card__line" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
