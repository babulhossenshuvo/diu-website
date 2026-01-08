import './Rankings.css';

const Rankings = () => {
    const rankings = [
        {
            name: 'QS World University',
            year: 'Rankings 2025',
            description: 'DIU ranked top 1000 worldwide and top 10 in Bangladesh',
            logo: '🏆'
        },
        {
            name: 'THE World University',
            year: 'Rankings 2024',
            description: 'DIU ranked top 1500 worldwide and top 5 in Bangladesh',
            logo: '🌍'
        },
        {
            name: 'Webometrics Global',
            year: 'Universities Rankings 2025-26',
            description: 'DIU ranked top 3000 worldwide and top 10 in Bangladesh',
            logo: '📊'
        },
        {
            name: 'THE Interdisciplinary',
            year: 'Science Rankings 2025',
            description: 'DIU ranked top 200 worldwide in interdisciplinary science',
            logo: '🔬'
        }
    ];

    return (
        <section className="rankings section">
            <div className="rankings-overlay"></div>
            <div className="container">
                <div className="rankings-content">
                    <div className="rankings-quote">
                        <span className="quote-mark">"</span>
                        <p className="quote-text">
                            Global Top-20 in SDG 4, Top-40 in SDG 8—DIU turns vision into measurable impact.
                        </p>
                        <span className="quote-mark">"</span>
                    </div>
                    <div className="rankings-grid">
                        {rankings.map((ranking, index) => (
                            <div key={index} className="ranking-card">
                                <div className="ranking-logo">{ranking.logo}</div>
                                <div className="ranking-info">
                                    <h4 className="ranking-name">{ranking.name}</h4>
                                    <p className="ranking-year">{ranking.year}</p>
                                    <p className="ranking-description">{ranking.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Rankings;
