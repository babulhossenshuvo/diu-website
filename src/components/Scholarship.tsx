import { Award, TrendingUp, Users, ArrowRight } from 'lucide-react';
import './Scholarship.css';

const Scholarship = () => {
    return (
        <section className="scholarship section">
            <div className="container">
                <div className="scholarship-content">
                    <div className="scholarship-text">
                        <div className="scholarship-badge">
                            <Award size={24} />
                            <span>Scholarship Program</span>
                        </div>
                        <h2 className="scholarship-title">
                            Up to <span className="highlight-text">100%</span> Tuition Coverage
                        </h2>
                        <p className="scholarship-description">
                            Every dream deserves a chance—DIU's scholarship programs turn ambition into achievement.
                        </p>

                        <div className="scholarship-features">
                            <div className="feature-item">
                                <TrendingUp size={24} />
                                <div>
                                    <h4>Top Achievers</h4>
                                    <p>Merit-based scholarships for outstanding students</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <Users size={24} />
                                <div>
                                    <h4>25+ Categories</h4>
                                    <p>Find a scholarship that fits your journey</p>
                                </div>
                            </div>
                        </div>

                        <div className="scholarship-testimonial">
                            <div className="quote-icon">"</div>
                            <p className="quote-text">
                                My DIU merit award let me create Bangladesh's first student AI start-up.
                            </p>
                            <p className="quote-author">— Rahim, CSE '25</p>
                        </div>

                        <div className="scholarship-actions">
                            <a href="#scholarship" className="btn btn-white btn-lg">
                                Estimate Your Scholarship
                                <ArrowRight size={20} />
                            </a>
                            <a href="#learn-more" className="btn btn-outline btn-lg">
                                Learn More
                            </a>
                        </div>
                    </div>

                    <div className="scholarship-visual">
                        <div className="percentage-circle">
                            <div className="percentage-inner">
                                <span className="percentage-number">100</span>
                                <span className="percentage-symbol">%</span>
                            </div>
                            <svg className="percentage-ring" viewBox="0 0 200 200">
                                <circle
                                    cx="100"
                                    cy="100"
                                    r="90"
                                    fill="none"
                                    stroke="rgba(255, 255, 255, 0.2)"
                                    strokeWidth="8"
                                />
                                <circle
                                    cx="100"
                                    cy="100"
                                    r="90"
                                    fill="none"
                                    stroke="#FFD700"
                                    strokeWidth="8"
                                    strokeDasharray="565.48"
                                    strokeDashoffset="0"
                                    strokeLinecap="round"
                                    className="percentage-progress"
                                />
                            </svg>
                        </div>
                        <div className="scholarship-stats">
                            <div className="stat-box">
                                <div className="stat-value">2,500+</div>
                                <div className="stat-label">Students Awarded</div>
                            </div>
                            <div className="stat-box">
                                <div className="stat-value">$5M+</div>
                                <div className="stat-label">Total Scholarships</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Scholarship;
