import { useState } from "react";
import { personalInfo } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Contact() {
    const ref = useScrollReveal();
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.message) {
            setStatus("error");
            return;
        }
        // Simulated submission
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setStatus(""), 4000);
    };

    return (
        <section id="contact" className="section contact" ref={ref}>
            <div className="section__container">
                <h2 className="section__title">Get In Touch</h2>
                <div className="contact__grid">
                    <form className="contact__form" onSubmit={handleSubmit}>
                        <div className="contact__field">
                            <label htmlFor="contact-name">Your Name</label>
                            <input
                                id="contact-name"
                                type="text"
                                name="name"
                                placeholder="John Doe"
                                value={form.name}
                                onChange={handleChange}
                                autoComplete="name"
                            />
                        </div>
                        <div className="contact__field">
                            <label htmlFor="contact-email">Your Email</label>
                            <input
                                id="contact-email"
                                type="email"
                                name="email"
                                placeholder="john@example.com"
                                value={form.email}
                                onChange={handleChange}
                                autoComplete="email"
                            />
                        </div>
                        <div className="contact__field">
                            <label htmlFor="contact-message">Your Message</label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows="5"
                                placeholder="Hello Pranav, I'd like to..."
                                value={form.message}
                                onChange={handleChange}
                            />
                        </div>
                        <button type="submit" className="btn btn--primary btn--full">
                            Send Message 🚀
                        </button>
                        {status === "success" && (
                            <p className="contact__status contact__status--success">
                                ✅ Message sent successfully! I'll get back to you soon.
                            </p>
                        )}
                        {status === "error" && (
                            <p className="contact__status contact__status--error">
                                ⚠️ Please fill in all fields.
                            </p>
                        )}
                    </form>

                    <div className="contact__info">
                        <h3 className="contact__info-title">Let's Connect</h3>
                        <p className="contact__info-text">
                            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                        </p>
                        <div className="contact__social-links">
                            <a href={personalInfo.socialLinks.github} target="_blank" rel="noopener noreferrer" className="contact__social-link">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.42-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                                </svg>
                                GitHub
                            </a>
                            <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="contact__social-link">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                                LinkedIn
                            </a>
                            <a href={personalInfo.socialLinks.email} className="contact__social-link">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                    <path d="M22 4l-10 8L2 4" />
                                </svg>
                                Email
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
