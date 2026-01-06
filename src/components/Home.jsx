import { Bus, MapPin, Calendar, ArrowRight } from 'lucide-react';

const Home = ({ onNavigate }) => {
    return (
        <div className="home-container animate-fade-in">
            <section style={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                textAlign: 'center',
                background: 'radial-gradient(circle at center, #1e293b 0%, #0f172a 100%)',
                padding: '2rem'
            }}>
                <div style={{
                    marginBottom: '2rem',
                    padding: '1rem',
                    background: 'rgba(99, 102, 241, 0.1)',
                    borderRadius: '50%',
                    display: 'inline-flex'
                }}>
                    <Bus size={64} color="var(--primary)" />
                </div>

                <h1 style={{
                    fontSize: '3.5rem',
                    marginBottom: '1rem',
                    fontWeight: '800',
                    letterSpacing: '-0.02em',
                    lineHeight: '1.2'
                }}>
                    Travel with <span style={{ color: 'var(--primary)' }}>Confidence</span>
                </h1>

                <p style={{
                    color: 'var(--text-muted)',
                    fontSize: '1.25rem',
                    maxWidth: '600px',
                    marginBottom: '2.5rem'
                }}>
                    Experience the most comfortable bus journeys with SK Travels.
                    Premium seats, on-time service, and safe travel.
                </p>

                <button className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }} onClick={onNavigate}>
                    Book Your Seat Now <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                </button>

                <div style={{
                    marginTop: '5rem',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '2rem',
                    width: '100%',
                    maxWidth: '900px'
                }}>
                    <Feature icon={<Calendar />} title="Easy Booking" desc="Book your tickets in 3 simple steps" />
                    <Feature icon={<MapPin />} title="Wide Coverage" desc="Connecting major cities across the state" />
                    <Feature icon={<Bus />} title="Luxury Fleet" desc="AC Sleeper and Semi-Sleeper buses" />
                </div>
            </section>
        </div>
    );
};

const Feature = ({ icon, title, desc }) => (
    <div style={{
        padding: '1.5rem',
        background: 'rgba(255,255,255,0.03)',
        borderRadius: 'var(--radius)',
        border: '1px solid var(--border)'
    }}>
        <div style={{ color: 'var(--primary)', marginBottom: '1rem' }}>{icon}</div>
        <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{desc}</p>
    </div>
);

export default Home;
