import { Link } from 'react-router-dom'
import './FeatureCard.css'

function FeatureCard({ icon, title, description, link }) {
    return (
        <div className="feature-card glass-card card-glow">
            <div className="feature-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{description}</p>
            {link && (
                <Link to={link} className="feature-link">
                    Explore <span>→</span>
                </Link>
            )}
        </div>
    )
}

export default FeatureCard
