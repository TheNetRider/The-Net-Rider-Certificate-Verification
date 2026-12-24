
import { Link } from "react-router-dom";

import {
    ShieldCheck,
    Target,
    Eye,
    Award,
    CheckCircle2,
    ArrowRight,
    Sparkles,
    GraduationCap,
    BrainCircuit,
    Code2,
    Globe2,
    MapPin,
    Building2,
    Network,
    CalendarDays,
    Lightbulb
} from "lucide-react";

import "./About.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const locations = [
    {
        city: "Multan",
        area: "Punjab, Pakistan",
        type: "Established Presence",
        icon: Building2
    },
    {
        city: "Karachi",
        area: "Gulshan-e-Iqbal, Sindh",
        type: "City Location",
        icon: Building2
    },
    {
        city: "Lahore",
        area: "Johar Town, Punjab",
        type: "City Location",
        icon: Building2
    },
    {
        city: "Islamabad",
        area: "Blue Area, Pakistan",
        type: "City Location",
        icon: Building2
    },
    {
        city: "Burewala",
        area: "Punjab, Pakistan",
        type: "Expansion",
        icon: MapPin
    },
    {
        city: "Dubai",
        area: "United Arab Emirates",
        type: "Remote Services",
        icon: Globe2
    }
];

function About() {
    return (
        <div className="about-page">

            <Navbar />

            {/* ================= HERO SECTION ================= */}

            <section className="about-hero">

                <div className="about-hero-content">

                    <span className="about-eyebrow">
                        <Sparkles size={15} />
                        ABOUT THE NET RIDER
                    </span>

                    <h1>
                        Empowering Skills.
                        <span> Connecting the World.</span>
                    </h1>

                    <p>
                        Since 2007, transforming lives through
                        technology education, digital innovation
                        and AI-powered opportunities.
                    </p>

                    <div className="about-hero-buttons">

                        <Link to="/contact" className="about-primary-btn">
                            Connect With Us
                            <ArrowRight size={18} />
                        </Link>

                        <Link to="/verify" className="about-secondary-btn">
                            <ShieldCheck size={18} />
                            Verify Certificate
                        </Link>

                    </div>

                    <div className="about-hero-trust">
                        <CheckCircle2 size={18} />
                        <span>Building Digital Futures Since 2007</span>
                    </div>

                </div>

                <div className="about-hero-visual">

                    <div className="about-visual-card">

                        <div className="about-visual-icon">
                            <BrainCircuit size={54} />
                        </div>

                        <span className="about-visual-label">
                            THE NET RIDER
                        </span>

                        <h2>Learn.</h2>
                        <h2 className="silver-text">Build. Innovate.</h2>

                        <div className="about-visual-line"></div>

                        <div className="about-verified">
                            <CheckCircle2 size={18} />
                            Since 2007
                        </div>

                    </div>

                    <div className="about-decoration about-decoration-one"></div>
                    <div className="about-decoration about-decoration-two"></div>

                </div>

            </section>

            {/* ================= COMPANY INTRODUCTION ================= */}

            <section className="about-story-section">

                <div className="about-section-heading">

                    <span className="about-eyebrow">
                        OUR STORY
                    </span>

                    <h2>
                        A Journey of Technology
                        <span> & Transformation</span>
                    </h2>

                    <p>
                        From practical IT education to modern AI-powered
                        solutions, The Net Rider continues to evolve
                        with the changing digital world.
                    </p>

                </div>

                <div className="about-story-content">

                    <div className="about-story-text">

                        <span className="about-story-label">
                            OUR FOUNDATION
                        </span>

                        <h3>
                            Built on Learning.
                            Driven by Innovation.
                        </h3>

                        <p>
                            Founded in 2007 by <strong>Humayun Khan Babar</strong>,
                            The Net Rider began with a mission to make
                            practical IT education accessible and help
                            individuals develop valuable digital skills.
                        </p>

                        <p>
                            Over the years, the organization has expanded
                            its learning initiatives into areas including
                            SEO, freelancing, Shopify, digital marketing,
                            networking and modern technology.
                        </p>

                        <p>
                            With a growing focus on Artificial Intelligence,
                            Generative AI, automation and agency systems,
                            The Net Rider continues to prepare learners
                            for opportunities in the evolving digital economy.
                        </p>

                        <div className="about-founder">

                            <div className="about-founder-icon">
                                <Lightbulb size={23} />
                            </div>

                            <div>
                                <strong>Humayun Khan Babar</strong>
                                <span>Founder — The Net Rider</span>
                            </div>

                        </div>

                    </div>

                    <div className="about-story-highlights">

                        <div className="about-highlight-card">
                            <CalendarDays size={27} />
                            <strong>2007</strong>
                            <span>Our Beginning</span>
                        </div>

                        <div className="about-highlight-card">
                            <Globe2 size={27} />
                            <strong>Beyond Multan</strong>
                            <span>Expanding Presence</span>
                        </div>

                        <div className="about-highlight-card">
                            <BrainCircuit size={27} />
                            <strong>AI & Automation</strong>
                            <span>Future-Focused Innovation</span>
                        </div>

                    </div>

                </div>

            </section>

            {/* ================= OUR EVOLUTION ================= */}

            <section className="about-evolution-section">

                <div className="about-section-heading">

                    <span className="about-eyebrow">
                        OUR EVOLUTION
                    </span>

                    <h2>
                        Growing With
                        <span> Technology</span>
                    </h2>

                    <p>
                        A continuous journey of learning, development
                        and embracing new digital possibilities.
                    </p>

                </div>

                <div className="about-evolution-grid">

                    <div className="about-evolution-card">
                        <span className="about-year">2007</span>
                        <GraduationCap size={32} />
                        <h3>Our Foundation</h3>
                        <p>
                            Started with a vision to make practical
                            computer and IT education accessible.
                        </p>
                    </div>

                    <div className="about-evolution-card">
                        <span className="about-year">2012</span>
                        <Award size={32} />
                        <h3>Global Recognition</h3>
                        <p>
                            Advanced its technology education journey
                            through Microsoft and Cisco certification
                            initiatives.
                        </p>
                    </div>

                    <div className="about-evolution-card">
                        <span className="about-year">2019</span>
                        <Globe2 size={32} />
                        <h3>Digital Expansion</h3>
                        <p>
                            Expanded learning initiatives into SEO,
                            freelancing, Shopify and digital marketing.
                        </p>
                    </div>

                    <div className="about-evolution-card">
                        <span className="about-year">Today</span>
                        <BrainCircuit size={32} />
                        <h3>AI Transformation</h3>
                        <p>
                            Embracing AI automation, Generative AI
                            and modern agency systems.
                        </p>
                    </div>

                </div>

            </section>

            {/* ================= SERVICES ================= */}

            <section className="about-services-section">

                <div className="about-section-heading">

                    <span className="about-eyebrow">
                        WHAT WE DO
                    </span>

                    <h2>
                        Technology That
                        <span> Creates Opportunities</span>
                    </h2>

                    <p>
                        Developing practical skills and digital solutions
                        for a technology-driven future.
                    </p>

                </div>

                <div className="about-services-grid">

                    <div className="about-service-card">
                        <GraduationCap size={32} />
                        <h3>Technology Education</h3>
                        <p>
                            Practical IT training and professional
                            skill development for learners.
                        </p>
                    </div>

                    <div className="about-service-card">
                        <BrainCircuit size={32} />
                        <h3>AI & Automation</h3>
                        <p>
                            Exploring Generative AI, intelligent
                            automation and modern AI workflows.
                        </p>
                    </div>

                    <div className="about-service-card">
                        <Code2 size={32} />
                        <h3>Digital Solutions</h3>
                        <p>
                            Supporting modern digital systems,
                            software solutions and technology services.
                        </p>
                    </div>

                    <div className="about-service-card">
                        <Network size={32} />
                        <h3>Digital Business</h3>
                        <p>
                            Learning and solutions across digital
                            marketing, freelancing and agency systems.
                        </p>
                    </div>

                </div>

            </section>

            {/* ================= LOCATIONS ================= */}

            <section className="about-locations-section">

                <div className="about-section-heading">

                    <span className="about-eyebrow">
                        OUR PRESENCE
                    </span>

                    <h2>
                        Beyond One City.
                        <span> Connecting More Opportunities.</span>
                    </h2>

                    <p>
                        The Net Rider's presence and services extend
                        beyond Multan, connecting with learners and
                        opportunities across different locations.
                    </p>

                </div>

                <div className="about-locations-grid">

                    {locations.map((location) => {
                        const LocationIcon = location.icon;

                        return (
                            <div
                                className="about-location-card"
                                key={location.city}
                            >

                                <div className="about-location-icon">
                                    <LocationIcon size={25} />
                                </div>

                                <div className="about-location-info">
                                    <h3>{location.city}</h3>
                                    <p>{location.area}</p>
                                    <span>{location.type}</span>
                                </div>

                                <MapPin
                                    className="about-location-pin"
                                    size={20}
                                />

                            </div>
                        );
                    })}

                </div>

                <p className="about-location-note">
                    Location information represents the current
                    presence and service areas. Physical branch
                    availability may vary by location.
                </p>

            </section>

            {/* ================= MISSION & VISION ================= */}

            <section className="about-mission-section">

                <div className="about-section-heading">

                    <span className="about-eyebrow">
                        OUR PURPOSE
                    </span>

                    <h2>
                        What Drives <span>Us</span>
                    </h2>

                    <p>
                        Empowering people through education,
                        technology and continuous innovation.
                    </p>

                </div>

                <div className="about-purpose-grid">

                    <div className="about-purpose-card">

                        <div className="about-purpose-icon">
                            <Target size={30} />
                        </div>

                        <h3>Our Mission</h3>

                        <p>
                            To empower individuals and organizations
                            with practical technology education,
                            innovative digital solutions and skills
                            that create meaningful opportunities.
                        </p>

                    </div>

                    <div className="about-purpose-card">

                        <div className="about-purpose-icon">
                            <Eye size={30} />
                        </div>

                        <h3>Our Vision</h3>

                        <p>
                            To contribute to a digitally empowered
                            future by promoting innovation, accessible
                            learning and global technology opportunities.
                        </p>

                    </div>

                </div>

            </section>

            {/* ================= CERTIFICATE VERIFICATION ================= */}

            <section className="about-verification-section">

                <div className="about-section-heading">

                    <span className="about-eyebrow">
                        STUDENT ACHIEVEMENT
                    </span>

                    <h2>
                        Your Achievement.
                        <span> Our Recognition.</span>
                    </h2>

                    <p>
                        The Net Rider's certificate verification portal
                        makes it convenient to check the authenticity
                        of issued certificates.
                    </p>

                </div>

                <div className="about-verification-card">

                    <div className="about-verification-icon">
                        <ShieldCheck size={35} />
                    </div>

                    <div className="about-verification-text">
                        <h3>Verify Your Certificate</h3>
                        <p>
                            Check certificate information against
                            available official records through
                            our online verification platform.
                        </p>
                    </div>

                    <Link to="/verify">
                        Verify Now
                        <ArrowRight size={18} />
                    </Link>

                </div>

            </section>

            {/* ================= FINAL CTA ================= */}

            <section className="about-cta">

                <div>
                    <span>LEARN • BUILD • INNOVATE • GROW</span>

                    <h2>
                        The Future Is Digital.
                        Let's Build It Together.
                    </h2>

                    <p>
                        Discover The Net Rider's journey and connect
                        with a world of technology-driven opportunities.
                    </p>
                </div>

                <Link to="/contact">
                    Connect With Us
                    <ArrowRight size={18} />
                </Link>

            </section>

            <Footer />

        </div>
    );
}

export default About;
