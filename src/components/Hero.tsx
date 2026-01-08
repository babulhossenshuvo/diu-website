import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <div className="container">
                    <div className="hero-text">
                        <h1 className="hero-title animate-fade-in">
                            Beyond Classrooms,<br />
                            We Build Futures.
                        </h1>
                        <p className="hero-subtitle animate-fade-in">
                            Study, create and connect on Bangladesh's most<br />
                            forward-thinking University grounds.
                        </p>
                        <div className="hero-actions animate-fade-in">
                            <button className="btn btn-white btn-lg">
                                Learn More
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hero-bottom-banner">
                <div className="container">
                    <div className="banner-content">
                        <p className="banner-text">
                            Shaping futures with a global vision - ranked among the world's best,<br />
                            proudly <span className="highlight">#1 in Bangladesh.</span>
                        </p>
                        <button className="btn btn-white btn-sm">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
