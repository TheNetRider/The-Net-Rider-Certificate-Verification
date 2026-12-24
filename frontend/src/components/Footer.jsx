
import { Link } from "react-router-dom";

import {
    Sparkles,
    Mail,
    Phone,
    ArrowUpRight,
    Award
} from "lucide-react";

import "./Footer.css";

function Footer() {
    return (
        <footer className="nr-footer">

            <div className="nr-footer-glow"></div>

            <div className="nr-footer-main">

                {/* Brand */}
                <div className="nr-footer-brand">

                    <Link to="/" className="nr-footer-logo">

                        <img
                            src="/logo.png"
                            alt="The Net Rider Logo"
                            className="nr-footer-logo-img"
                        />

                        <div className="nr-footer-logo-text">

                            <span className="nr-footer-brand-name">
                                THE NET RIDER
                            </span>

                            <small>
                                LEARN • INNOVATE • EXCEL
                            </small>

                        </div>

                    </Link>

                    <p>
                        A journey of learning, technology
                        and innovation.
                    </p>

                    <div className="nr-footer-tagline">
                        <Sparkles size={16} />
                        <span>
                            Inspiring Tomorrow Through Technology.
                        </span>
                    </div>

                </div>

                {/* Quick Links */}
                <div className="nr-footer-links">

                    <h3>Explore</h3>

                    <Link to="/">Home</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/verify">Verify Certificate</Link>
                    <Link to="/contact">Contact Us</Link>

                </div>

                {/* Platform */}
                <div className="nr-footer-links">

                    <h3>Our Platform</h3>

                    <Link to="/verify">
                        <Award size={15} />
                        Certificate Verification
                    </Link>

                    <Link to="/about">Our Mission</Link>
                    <Link to="/about">Why The Net Rider</Link>

                </div>

                {/* Contact */}
                <div className="nr-footer-contact">

                    <h3>Get in Touch</h3>

                    <p>
                        Let's connect and grow together.
                    </p>

                    <a href="mailto:thenetrider295@gmail.com">
                        <Mail size={16} />
                        thenetrider295@gmail.com
                    </a>

                    <a href="tel:03339991018">
                        <Phone size={16} />
                        03339991018
                    </a>

                    <Link
                        to="/contact"
                        className="nr-footer-contact-btn"
                    >
                        Contact Us
                        <ArrowUpRight size={16} />
                    </Link>

                </div>

            </div>

            {/* Bottom */}
            <div className="nr-footer-bottom">

                <p>
                    © {new Date().getFullYear()} The Net Rider.
                    All rights reserved.
                </p>

                <p className="nr-footer-bottom-tagline">
                    Learn Today. Lead Tomorrow.
                </p>

            </div>

        </footer>
    );
}

export default Footer;
