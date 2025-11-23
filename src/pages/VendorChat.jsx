import AIChat from '../components/AIChat'
import { VenueIcon, CameraIcon, DrinkIcon, FlowerIcon, MusicIcon, StyleIcon, DecorIcon, PinIcon } from '../components/Icons'
import './VendorChat.css'

function VendorChat() {
    return (
        <div className="vendor-chat page">
            <div className="page-header">
                <div className="container">
                    <h1 className="gradient-text">AI Vendor Negotiation Assistant</h1>
                    <p>Get expert tips and strategies to negotiate the best deals with your vendors</p>
                </div>
            </div>

            <div className="container">
                <div className="chat-content">
                    <div className="vendor-categories glass-card">
                        <h3>Vendor Categories</h3>
                        <div className="category-list">
                            <button className="category-btn"><VenueIcon /> Venue</button>
                            <button className="category-btn"><CameraIcon /> Photography</button>
                            <button className="category-btn"><DrinkIcon /> Catering</button>
                            <button className="category-btn"><FlowerIcon /> Florals</button>
                            <button className="category-btn"><MusicIcon /> Entertainment</button>
                            <button className="category-btn"><StyleIcon /> Attire</button>
                            <button className="category-btn"><DecorIcon /> Cake</button>
                            <button className="category-btn"><PinIcon /> Transportation</button>
                        </div>

                        <div className="tips-section">
                            <h4>Negotiation Tips</h4>
                            <ul>
                                <li>Book during off-peak seasons for better rates</li>
                                <li>Bundle services for package discounts</li>
                                <li>Be upfront about your budget</li>
                                <li>Ask about payment plans</li>
                                <li>Get everything in writing</li>
                            </ul>
                        </div>
                    </div>

                    <div className="chat-section">
                        <AIChat
                            systemPrompt="I'm your AI vendor negotiation assistant. Ask me about pricing strategies, contract terms, or how to get the best value from your wedding vendors!"
                            placeholder="Ask about vendor negotiations..."
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VendorChat
