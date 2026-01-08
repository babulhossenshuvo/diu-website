import { ArrowRight } from 'lucide-react';
import './Programs.css';

const Programs = () => {
    const tabs = [
        { name: 'Undergraduate Programs', active: true },
        { name: 'Postgraduate Programs', active: false }
    ];

    return (
        <section className="programs section">
            <div className="container">
                <div className="programs-header">
                    <h2 className="section-title">Find Your Degree at DIU</h2>
                    <p className="section-description">
                        38 programs • 6 faculties • Undergraduate & Graduate pathways
                    </p>
                    <a href="#faculties" className="link-primary">
                        Browse our All Faculties <ArrowRight size={16} />
                    </a>
                </div>

                <div className="programs-tabs">
                    {tabs.map((tab, index) => (
                        <button
                            key={index}
                            className={`tab-button ${tab.active ? 'active' : ''}`}
                        >
                            {tab.name} →
                        </button>
                    ))}
                </div>

                <div className="programs-content">
                    <div className="programs-grid">
                        <div className="program-category">
                            <h3 className="category-title">Engineering & Technology</h3>
                            <ul className="program-list">
                                <li><a href="#">Computer Science & Engineering</a></li>
                                <li><a href="#">Software Engineering</a></li>
                                <li><a href="#">Electrical & Electronic Engineering</a></li>
                                <li><a href="#">Civil Engineering</a></li>
                            </ul>
                        </div>
                        <div className="program-category">
                            <h3 className="category-title">Business & Economics</h3>
                            <ul className="program-list">
                                <li><a href="#">Business Administration</a></li>
                                <li><a href="#">Accounting & Information Systems</a></li>
                                <li><a href="#">Finance & Banking</a></li>
                                <li><a href="#">Marketing</a></li>
                            </ul>
                        </div>
                        <div className="program-category">
                            <h3 className="category-title">Arts & Humanities</h3>
                            <ul className="program-list">
                                <li><a href="#">English Language & Literature</a></li>
                                <li><a href="#">Journalism & Media Studies</a></li>
                                <li><a href="#">Law</a></li>
                                <li><a href="#">Public Health</a></li>
                            </ul>
                        </div>
                        <div className="program-category">
                            <h3 className="category-title">Science & Technology</h3>
                            <ul className="program-list">
                                <li><a href="#">Pharmacy</a></li>
                                <li><a href="#">Nutrition & Food Science</a></li>
                                <li><a href="#">Environmental Science</a></li>
                                <li><a href="#">Textile Engineering</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Programs;
