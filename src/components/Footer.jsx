import Logo from './Logo'
import { CameraIcon, PinIcon, UsersIcon, TwitterIcon } from './Icons'
import './Footer.css'

function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <div className="footer-logo" style={{ marginBottom: '1rem' }}>
                            <Logo />
                        </div>
                        <p>Transform your dream wedding into reality with AI-powered design and planning tools.</p>
                    </div>

                    <div className="footer-section">
                        <h4>Features</h4>
                        <ul>
                            <li>Decor Visualizer</li>
                            <li>Seating Optimizer</li>
                            <li>Invitation Generator</li>
                            <li>Vendor Negotiation</li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Connect</h4>
                        <div className="social-links">
                            <a href="#" aria-label="Instagram"><CameraIcon /></a>
                            <a href="#" aria-label="Pinterest"><PinIcon /></a>
                            <a href="#" aria-label="Facebook"><UsersIcon /></a>
                            <a href="#" aria-label="Twitter"><TwitterIcon /></a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2025 AI Wedding Architect. Crafted with Care and AI.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
