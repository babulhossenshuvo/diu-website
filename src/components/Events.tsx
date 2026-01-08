import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import './Events.css';

const Events = () => {
    const events = [
        {
            id: 1,
            title: 'International Research Conference 2026',
            date: '2026-02-15',
            category: 'Conference',
            location: 'Main Auditorium',
            image: 'conference',
        },
        {
            id: 2,
            title: 'Career Fair & Industry Networking',
            date: '2026-02-20',
            category: 'Career',
            location: 'Campus Ground',
            image: 'career',
        },
        {
            id: 3,
            title: 'Tech Innovation Showcase',
            date: '2026-02-25',
            category: 'Technology',
            location: 'Innovation Hub',
            image: 'tech',
        },
        {
            id: 4,
            title: 'Cultural Festival 2026',
            date: '2026-03-01',
            category: 'Cultural',
            location: 'Open Theater',
            image: 'cultural',
        },
    ];

    return (
        <section className="events section">
            <div className="container">
                <div className="events-header">
                    <h2 className="section-title">Recent Events</h2>
                    <a href="#all-events" className="view-all-link">
                        Explore All Events <ArrowRight size={18} />
                    </a>
                </div>

                <div className="events-grid">
                    {events.map((event, index) => (
                        <div key={event.id} className={`event-card ${index === 0 ? 'featured' : ''}`}>
                            <div className="event-image">
                                <div className={`event-placeholder event-${event.image}`}>
                                    <Calendar size={48} />
                                </div>
                                <div className="event-badge badge badge-primary">{event.category}</div>
                            </div>
                            <div className="event-content">
                                <div className="event-date">
                                    <Calendar size={16} />
                                    <span>{new Date(event.date).toLocaleDateString('en-US', {
                                        month: 'long',
                                        day: 'numeric',
                                        year: 'numeric'
                                    })}</span>
                                </div>
                                <h3 className="event-title">{event.title}</h3>
                                <div className="event-location">
                                    <MapPin size={16} />
                                    <span>{event.location}</span>
                                </div>
                                <a href={`#event-${event.id}`} className="event-link">
                                    Learn More <ArrowRight size={16} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Events;
