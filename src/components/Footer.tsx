import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import './Footer.css';

const Footer = () => {
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 500);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const footerLinks = {
        getInTouch: [
            { name: 'Contact', href: '#contact' },
            { name: 'Meet With Us', href: '#meet' },
            { name: 'Privacy Statement', href: '#privacy' },
            { name: 'Location Map', href: '#location' },
        ],
        branding: [
            { name: 'DIU Branding', href: '#branding' },
            { name: 'Career', href: '#career' },
            { name: 'Blog', href: '#blog' },
            { name: 'Photo Gallery', href: '#gallery' },
        ],
        usefulLinks: [
            { name: 'Internship Portal', href: '#internship' },
            { name: 'Convocation', href: '#convocation' },
            { name: 'Prospectus', href: '#prospectus' },
            { name: 'FAQ', href: '#faq' },
        ],
        quickLinks: [
            { name: 'DIU News', href: '#news' },
            { name: 'Students', href: '#students' },
            { name: 'Teachers', href: '#teachers' },
            { name: 'Alumni', href: '#alumni' },
        ],
    };

    return (
        <footer className="footer">
            {/* Newsletter Section */}
            <div className="footer-newsletter">
                <div className="container">
                    <div className="newsletter-content">
                        <div className="newsletter-text">
                            <h3>Subscribe to Our Newsletter</h3>
                            <p>Stay updated with the latest news, events, and opportunities</p>
                        </div>
                        <div className="newsletter-form">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="newsletter-input"
                            />
                            <button className="btn btn-primary">Subscribe</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="footer-main">
                <div className="container">
                    <div className="footer-grid">
                        {/* About Section */}
                        <div className="footer-column">
                            <div className="footer-logo">
                                <div className="logo-icon">DIU</div>
                                <div className="logo-text">
                                    <div className="logo-title">Daffodil International</div>
                                    <div className="logo-subtitle">University</div>
                                </div>
                            </div>
                            <p className="footer-description">
                                Shaping futures with a global vision - ranked among the world's best,
                                proudly #1 in Bangladesh.
                            </p>
                            <div className="footer-contact">
                                <div className="contact-item">
                                    <Phone size={16} />
                                    <span>+880 1713 493000</span>
                                </div>
                                <div className="contact-item">
                                    <Mail size={16} />
                                    <span>info@daffodilvarsity.edu.bd</span>
                                </div>
                                <div className="contact-item">
                                    <MapPin size={16} />
                                    <span>Dhaka, Bangladesh</span>
                                </div>
                            </div>
                            <div className="footer-social">
                                <a href="#" className="social-link" aria-label="Facebook">
                                    <Facebook size={20} />
                                </a>
                                <a href="#" className="social-link" aria-label="Twitter">
                                    <Twitter size={20} />
                                </a>
                                <a href="#" className="social-link" aria-label="Instagram">
                                    <Instagram size={20} />
                                </a>
                                <a href="#" className="social-link" aria-label="LinkedIn">
                                    <Linkedin size={20} />
                                </a>
                                <a href="#" className="social-link" aria-label="YouTube">
                                    <Youtube size={20} />
                                </a>
                            </div>
                        </div>

                        {/* Links Columns */}
                        <div className="footer-column">
                            <h4 className="footer-heading">Get in Touch</h4>
                            <ul className="footer-links">
                                {footerLinks.getInTouch.map((link) => (
                                    <li key={link.name}>
                                        <a href={link.href}>{link.name}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-heading">Branding</h4>
                            <ul className="footer-links">
                                {footerLinks.branding.map((link) => (
                                    <li key={link.name}>
                                        <a href={link.href}>{link.name}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-heading">Useful Links</h4>
                            <ul className="footer-links">
                                {footerLinks.usefulLinks.map((link) => (
                                    <li key={link.name}>
                                        <a href={link.href}>{link.name}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-heading">Quick Links</h4>
                            <ul className="footer-links">
                                {footerLinks.quickLinks.map((link) => (
                                    <li key={link.name}>
                                        <a href={link.href}>{link.name}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        <p className="copyright">
                            Copyright © {new Date().getFullYear()} Daffodil International University. All Rights Reserved.
                        </p>
                        <div className="footer-bottom-links">
                            <a href="#privacy">Privacy Policy</a>
                            <a href="#terms">Terms of Service</a>
                            <a href="#cookies">Cookie Policy</a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll to Top Button */}
            <button
                className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
                onClick={scrollToTop}
                aria-label="Scroll to top"
            >
                <ArrowUp size={24} />
            </button>
        </footer>
    );
};

export default Footer;
