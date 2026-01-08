import { ArrowRight, GraduationCap, Users, Globe } from 'lucide-react';
import './Vision.css';

const Vision = () => {
    const quickLinks = [
        {
            icon: <GraduationCap size={32} />,
            title: 'Browse All Faculties',
            description: '6 faculties offering diverse programs',
            link: '#faculties'
        },
        {
            icon: <Users size={32} />,
            title: 'Undergraduate Programs',
            description: 'Start your academic journey',
            link: '#undergraduate'
        },
        {
            icon: <Globe size={32} />,
            title: 'Postgraduate Programs',
            description: 'Advance your expertise',
            link: '#postgraduate'
        }
    ];

    return (
        <section className="vision section">
            <div className="container">
                <div className="vision-header">
                    <h2 className="section-title">Vision — Where We're Heading</h2>
                    <p className="section-description">
                        Becoming a globally recognized center of excellence through innovative, learner-centric,
                        technology-driven education, and impactful research fostering a diverse, international
                        academic community that actively shapes brighter future for all.
                    </p>
                </div>

                <div className="vision-content">
                    <div className="grid grid-cols-3">
                        {quickLinks.map((item, index) => (
                            <div key={index} className="card card-interactive">
                                <div className="card-body">
                                    <div className="card-icon">{item.icon}</div>
                                    <h3 className="card-title">{item.title}</h3>
                                    <p className="card-description">{item.description}</p>
                                    <a href={item.link} className="card-link">
                                        Explore <ArrowRight size={16} />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="vision-cta">
                    <div className="cta-content">
                        <h3>38 programs • 6 faculties • Undergraduate & Graduate pathways</h3>
                        <div className="cta-actions">
                            <a href="#faculties" className="btn btn-primary">
                                Browse our All Faculties
                            </a>
                            <a href="#programs" className="btn btn-outline">
                                View All Programs
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Vision;
