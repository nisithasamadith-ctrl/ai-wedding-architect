import { Link } from 'react-router-dom'
import FeatureCard from '../components/FeatureCard'
import { DecorIcon, SeatingIcon, InviteIcon, VendorIcon, StyleIcon, VenueIcon, SparkleIcon } from '../components/Icons'
import './Home.css'

function Home() {
    const features = [
        {
            icon: <DecorIcon />,
            title: 'AI Decor Visualizer',
            description: 'Transform your vision into reality with AI-powered decor suggestions and visual previews.',
            link: '/decor'
        },
        {
            icon: <SeatingIcon />,
            title: 'Smart Seating Chart',
            description: 'Optimize guest seating with AI that considers relationships and preferences.',
            link: '/seating'
        },
        {
            icon: <InviteIcon />,
            title: 'Invitation Generator',
            description: 'Create stunning, personalized invitations with AI-assisted design and copywriting.',
            link: '/invitations'
        },
        {
            icon: <VendorIcon />,
            title: 'Vendor Negotiation',
            description: 'Get AI-powered tips and strategies to negotiate the best deals with vendors.',
            link: '/vendor-chat'
        },
        {
            icon: <StyleIcon />,
            title: 'Style Recommender',
            description: 'Discover your perfect dress or suit with personalized AI recommendations.',
            link: '/style'
        },
        {
            icon: <VenueIcon />,
            title: '3D Venue Layout',
            description: 'Visualize and plan your venue layout in stunning 3D with AI assistance.',
            link: '/venue'
        }
    ]

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-background"></div>
                <div className="container hero-content">
                    <div className="hero-text slide-up">
                        <h1 className="gradient-text">Design Your Dream Wedding with AI</h1>
                        <p className="hero-subtitle">
                            Transform your vision into reality with cutting-edge AI technology.
                            From decor to seating charts, we've got every detail covered.
                        </p>
                        <div className="hero-cta">
                            <Link to="/decor" className="btn-primary">Start Designing <span style={{ marginLeft: '8px' }}><SparkleIcon /></span></Link>
                            <Link to="/venue" className="btn-secondary">Explore 3D Venue</Link>
                        </div>
                    </div>
                    <div className="hero-image float">
                        <div className="hero-image-container glass-card" style={{
                            height: '500px',
                            background: 'linear-gradient(135deg, #121212 0%, #2C2C2C 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            {/* Decorative Art Deco Elements */}
                            <div style={{
                                position: 'absolute',
                                inset: '20px',
                                border: '1px solid rgba(197, 160, 89, 0.3)',
                                zIndex: 1
                            }}></div>
                            <div style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%) rotate(45deg)',
                                width: '300px',
                                height: '300px',
                                border: '1px solid rgba(197, 160, 89, 0.1)',
                            }}></div>
                            <div style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                textAlign: 'center',
                                zIndex: 2
                            }}>

                                <h3 style={{ color: 'var(--gold-light)', fontFamily: 'Playfair Display', fontSize: '2.5rem', marginBottom: '0.5rem' }}>The Art of</h3>
                                <h2 style={{ color: 'var(--gold-primary)', fontFamily: 'Playfair Display', fontSize: '3.5rem', textTransform: 'uppercase', letterSpacing: '0.2em', border: 'none' }}>Celebration</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="section features-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="gradient-text">AI-Powered Wedding Tools</h2>
                        <p>Everything you need to plan the perfect wedding, powered by artificial intelligence</p>
                    </div>
                    <div className="grid-3">
                        {features.map((feature, idx) => (
                            <Link to={feature.link} key={idx} style={{ textDecoration: 'none' }}>
                                <FeatureCard {...feature} />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="section how-it-works">
                <div className="container">
                    <h2 className="gradient-text">How It Works</h2>
                    <div className="steps-grid">
                        <div className="step glass-card">
                            <div className="step-number">1</div>
                            <h3>Share Your Vision</h3>
                            <p>Tell our AI about your dream wedding - style, colors, preferences, and budget.</p>
                        </div>
                        <div className="step glass-card">
                            <div className="step-number">2</div>
                            <h3>AI Creates Magic</h3>
                            <p>Our advanced AI analyzes your input and generates personalized recommendations.</p>
                        </div>
                        <div className="step glass-card">
                            <div className="step-number">3</div>
                            <h3>Refine & Perfect</h3>
                            <p>Iterate with AI assistance until every detail matches your vision perfectly.</p>
                        </div>
                        <div className="step glass-card">
                            <div className="step-number">4</div>
                            <h3>Bring It to Life</h3>
                            <p>Export your plans, share with vendors, and watch your dream wedding come true.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section testimonials">
                <div className="container">
                    <h2 className="gradient-text">Love Stories</h2>
                    <div className="grid-3">
                        <div className="testimonial glass-card">
                            <div className="stars">⭐⭐⭐⭐⭐</div>
                            <p>"The AI decor visualizer helped us create a stunning rose gold theme. Our guests couldn't stop talking about how beautiful everything looked!"</p>
                            <div className="author">
                                <strong>Sarah & Michael</strong>
                                <span>Married June 2024</span>
                            </div>
                        </div>
                        <div className="testimonial glass-card">
                            <div className="stars">⭐⭐⭐⭐⭐</div>
                            <p>"The seating chart optimizer saved us hours of stress. It perfectly balanced family dynamics and created the best atmosphere."</p>
                            <div className="author">
                                <strong>Emily & James</strong>
                                <span>Married September 2024</span>
                            </div>
                        </div>
                        <div className="testimonial glass-card">
                            <div className="stars">⭐⭐⭐⭐⭐</div>
                            <p>"From invitations to venue layout, every AI tool was incredible. This made planning our wedding actually enjoyable!"</p>
                            <div className="author">
                                <strong>Jessica & David</strong>
                                <span>Married November 2024</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <div className="cta-card glass-card">
                        <h2 className="gradient-text">Ready to Design Your Dream Wedding?</h2>
                        <p>Join thousands of couples who've created their perfect day with AI assistance</p>
                        <Link to="/decor" className="btn-primary btn-large">Get Started Free <span style={{ marginLeft: '8px' }}><SparkleIcon /></span></Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
