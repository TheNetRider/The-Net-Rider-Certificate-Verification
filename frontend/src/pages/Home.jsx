
import { Link } from "react-router-dom";

import {
    ShieldCheck,
    Search,
    CheckCircle2,
    ArrowRight,
    LockKeyhole,
    FileCheck2,
    Globe2,
    BadgeCheck,
    ChevronRight,
    BrainCircuit,
    Code2,
    Lightbulb,
    GraduationCap,
    Network,
    Sparkles,
    Rocket
} from "lucide-react";

import "./Home.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
    return (
        <div className="home-page">

            <Navbar />

            {/* ================= HERO SECTION ================= */}

            <section className="home-hero">

                <div className="hero-background-circle circle-one"></div>
                <div className="hero-background-circle circle-two"></div>
                <div className="hero-background-grid"></div>

                <div className="hero-container">

                    {/* HERO LEFT CONTENT */}

                    <div className="hero-content">

                        <div className="hero-badge">
                            <Sparkles size={15} />
                            <span>
                                TECHNOLOGY • INNOVATION • GROWTH
                            </span>
                        </div>

                        <h1>
                            Building Skills.
                            <span> Shaping the Future.</span>
                        </h1>

                        <p className="hero-description">
                            Empowering people through technology education,
                            AI innovation and digital solutions since 2007.
                        </p>

                        <div className="hero-buttons">

                            <Link
                                to="/about"
                                className="hero-primary-btn"
                            >
                                Explore Our Story
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="/verify"
                                className="hero-secondary-btn"
                            >
                                <ShieldCheck size={18} />
                                Verify Certificate
                            </Link>

                        </div>

                        <div className="hero-trust">

                            <div className="trust-icon">
                                <CheckCircle2 size={17} />
                            </div>

                            <span>
                                Trusted Technology Education Since 2007
                            </span>

                        </div>

                    </div>

                    {/* HERO RIGHT VISUAL */}

                    <div className="hero-visual">

                        <div className="visual-glow"></div>
                        <div className="visual-ring"></div>

                        <div className="certificate-card">

                            <div className="certificate-top">

                                <div>
                                    <span className="certificate-label">
                                        THE NET RIDER
                                    </span>

                                    <span className="certificate-sub-label">
                                        DIGITAL EXCELLENCE
                                    </span>
                                </div>

                                <div className="certificate-logo-icon">
                                    <BrainCircuit size={25} />
                                </div>

                            </div>

                            <div className="certificate-divider"></div>

                            <div className="certificate-content">

                                <span className="certificate-small">
                                    OUR VISION
                                </span>

                                <h3>Innovation</h3>

                                <p className="certificate-presented">
                                    Creating opportunities through technology.
                                </p>

                                <h4>Since 2007</h4>

                                <div className="certificate-line"></div>

                                <p className="certificate-course">
                                    LEARN • BUILD • INNOVATE
                                </p>

                            </div>

                            <div className="certificate-bottom">

                                <div>
                                    <span>OUR FOUNDATION</span>
                                    <strong>Multan, Pakistan</strong>
                                </div>

                                <div className="certificate-seal">
                                    <ShieldCheck size={25} />
                                </div>

                            </div>

                            <div className="certificate-verified">
                                <CheckCircle2 size={16} />
                                Innovation You Can Trust
                            </div>

                        </div>

                        {/* FLOATING AI CARD */}

                        <div className="floating-verified">

                            <div className="floating-check">
                                <BrainCircuit size={21} />
                            </div>

                            <div>
                                <strong>AI Innovation</strong>
                                <span>Future Focused</span>
                            </div>

                        </div>

                        {/* FLOATING EDUCATION CARD */}

                        <div className="floating-security">

                            <GraduationCap size={21} />
                            <span>Knowledge & Growth</span>

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= TRUST STRIP ================= */}

            <section className="trust-strip">

                <div className="trust-strip-container">

                    <div className="trust-item">
                        <GraduationCap size={23} />
                        <span>Technology Education</span>
                    </div>

                    <div className="trust-item">
                        <BrainCircuit size={23} />
                        <span>AI Innovation</span>
                    </div>

                    <div className="trust-item">
                        <Code2 size={23} />
                        <span>Digital Solutions</span>
                    </div>

                    <div className="trust-item">
                        <Globe2 size={23} />
                        <span>Global Opportunities</span>
                    </div>

                </div>

            </section>

            {/* ================= ABOUT SECTION ================= */}

            <section className="home-about section-padding">

                <div className="section-heading">

                    <span className="section-eyebrow">
                        ABOUT THE NET RIDER
                    </span>

                    <h2>
                        A Journey of Technology
                        <span> & Transformation</span>
                    </h2>

                    <p>
                        Founded in 2007 by Humayun Khan Babar in Multan,
                        The Net Rider began with a mission to make practical
                        IT education accessible. Today, it continues to
                        embrace innovation through AI, automation and
                        modern digital technologies.
                    </p>

                </div>

                <div className="about-feature-grid">

                    <div className="about-feature-card">

                        <div className="feature-icon">
                            <GraduationCap size={27} />
                        </div>

                        <h3>Technology Education</h3>

                        <p>
                            Building strong foundations through practical
                            IT training, hands-on learning and technical
                            skill development.
                        </p>

                    </div>

                    <div className="about-feature-card">

                        <div className="feature-icon">
                            <BrainCircuit size={27} />
                        </div>

                        <h3>AI & Automation</h3>

                        <p>
                            Embracing Artificial Intelligence, Generative
                            AI and automation to create modern digital
                            opportunities.
                        </p>

                    </div>

                    <div className="about-feature-card">

                        <div className="feature-icon">
                            <Network size={27} />
                        </div>

                        <h3>Digital Innovation</h3>

                        <p>
                            Advancing software solutions, networking and
                            agency systems to contribute to the evolving
                            digital ecosystem.
                        </p>

                    </div>

                </div>

                <div className="about-more">

                    <Link to="/about">
                        Explore Our Story
                        <ChevronRight size={18} />
                    </Link>

                </div>

            </section>

            {/* ================= OUR JOURNEY ================= */}

            <section className="how-it-works section-padding">

                <div className="section-heading">

                    <span className="section-eyebrow">
                        OUR EVOLUTION
                    </span>

                    <h2>
                        Growing Through
                        <span> Innovation</span>
                    </h2>

                    <p>
                        From the early days of practical IT training
                        to the evolving world of Artificial Intelligence.
                    </p>

                </div>

                <div className="steps-grid">

                    <div className="step-card">

                        <div className="step-number">2007</div>

                        <div className="step-icon">
                            <GraduationCap size={28} />
                        </div>

                        <h3>Our Foundation</h3>

                        <p>
                            Founded in 2007 by Humayun Khan Babar,
                            The Net Rider has grown beyond its roots in Multan,
                            expanding its technology education and digital services
                            across multiple locations and international markets.
                        </p>

                    </div>

                    <div className="step-connector">
                        <ArrowRight size={23} />
                    </div>

                    <div className="step-card">

                        <div className="step-number">2009</div>

                        <div className="step-icon">
                            <Globe2 size={28} />
                        </div>

                        <h3>Expanding Horizons</h3>

                        <p>
                            <p>
                                Expanded training programs to multiple cities,
                                making quality IT education accessible to more
                                students and creating new learning opportunities
                                across Pakistan.
                            </p>
                        </p>

                    </div>

                    <div className="step-connector">
                        <ArrowRight size={23} />
                    </div>

                    <div className="step-card">

                        <div className="step-number">2023</div>

                        <div className="step-icon">
                            <BrainCircuit size={28} />
                        </div>

                        <h3>AI Transformation</h3>

                        <p>
                            Embraced Artificial Intelligence, Generative AI
                            and automation, expanding into modern digital
                            solutions and innovative technology services.
                        </p>

                    </div>

                </div>

            </section>

            {/* ================= CERTIFICATE VERIFICATION ================= */}

            <section className="home-about section-padding">

                <div className="section-heading">

                    <span className="section-eyebrow">
                        STUDENT ACHIEVEMENT
                    </span>

                    <h2>
                        Your Achievement.
                        <span> Our Recognition.</span>
                    </h2>

                    <p>
                        Every learning achievement deserves recognition.
                        Students can conveniently verify certificates
                        issued by The Net Rider through our online portal.
                    </p>

                </div>

                <div className="about-feature-grid">

                    <div className="about-feature-card">

                        <div className="feature-icon">
                            <FileCheck2 size={27} />
                        </div>

                        <h3>Official Certificates</h3>

                        <p>
                            Access verification for certificates
                            issued by The Net Rider.
                        </p>

                    </div>

                    <div className="about-feature-card">

                        <div className="feature-icon">
                            <LockKeyhole size={27} />
                        </div>

                        <h3>Secure Verification</h3>

                        <p>
                            Check certificate authenticity through
                            our online verification system.
                        </p>

                    </div>

                    <div className="about-feature-card">

                        <div className="feature-icon">
                            <BadgeCheck size={27} />
                        </div>

                        <h3>Recognize Your Success</h3>

                        <p>
                            Let your achievements be verified
                            with confidence and transparency.
                        </p>

                    </div>

                </div>

                <div className="about-more">

                    <Link to="/verify">
                        Verify Your Certificate
                        <ChevronRight size={18} />
                    </Link>

                </div>

            </section>

            {/* ================= CTA SECTION ================= */}

            <section className="home-cta-section">

                <div className="cta-decoration cta-circle-one"></div>
                <div className="cta-decoration cta-circle-two"></div>

                <div className="cta-content">

                    <div className="cta-icon">
                        <Lightbulb size={31} />
                    </div>

                    <span>LEARN • BUILD • INNOVATE • GROW</span>

                    <h2>
                        The Future Is Digital.
                        <br />
                        Let's Build It Together.
                    </h2>

                    <p>
                        Discover the journey of The Net Rider,
                        explore our technology-driven vision
                        and stay connected with our team.
                    </p>

                    <Link to="/contact" className="cta-button">
                        Connect With Us
                        <ArrowRight size={19} />
                    </Link>

                </div>

            </section>

            <Footer />

        </div>
    );
}

export default Home;
