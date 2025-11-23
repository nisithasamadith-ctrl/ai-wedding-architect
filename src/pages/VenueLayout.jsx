import { useState } from 'react'
import { VenueIcon, TreeIcon, SunIcon, MusicIcon, DrinkIcon, CheckIcon, SparkleIcon } from '../components/Icons'
import './VenueLayout.css'

function VenueLayout() {
    const [venueType, setVenueType] = useState('ballroom')
    const [guestCount, setGuestCount] = useState(100)
    const [layout, setLayout] = useState(null)
    const [isGenerating, setIsGenerating] = useState(false)

    const venueTypes = [
        { id: 'ballroom', name: 'Formal Ballroom', icon: <VenueIcon /> },
        { id: 'garden', name: 'Outdoor Garden', icon: <TreeIcon /> },
        { id: 'beach', name: 'Beach', icon: <SunIcon /> },
        { id: 'barn', name: 'Rustic Barn', icon: <TreeIcon /> },
        { id: 'loft', name: 'Modern Loft', icon: <VenueIcon /> }
    ]

    const generateLayout = () => {
        setIsGenerating(true)

        setTimeout(() => {
            const tablesNeeded = Math.ceil(guestCount / 8)
            setLayout({
                tables: tablesNeeded,
                danceFloor: true,
                bar: guestCount > 50 ? 2 : 1,
                features: [
                    `${tablesNeeded} round tables (8 guests each)`,
                    `${Math.ceil(guestCount / 10)} cocktail tables`,
                    `Dance floor: ${guestCount > 100 ? 'Large' : 'Medium'} (20x20 ft)`,
                    `${guestCount > 50 ? 'Two' : 'One'} bar station(s)`,
                    'DJ/Band stage area',
                    'Photo booth corner',
                    'Gift table and guest book station'
                ]
            })
            setIsGenerating(false)
        }, 2000)
    }

    return (
        <div className="venue-layout page">
            <div className="page-header">
                <div className="container">
                    <h1 className="gradient-text">3D Venue Layout Designer</h1>
                    <p>Visualize and plan your perfect venue layout with AI assistance</p>
                </div>
            </div>

            <div className="container">
                <div className="layout-content">
                    <div className="controls-panel glass-card">
                        <h2>Venue Details</h2>

                        <div className="control-group">
                            <label>Venue Type</label>
                            <div className="venue-grid">
                                {venueTypes.map(venue => (
                                    <button
                                        key={venue.id}
                                        className={`venue-option ${venueType === venue.id ? 'active' : ''}`}
                                        onClick={() => setVenueType(venue.id)}
                                    >
                                        <span className="venue-icon">{venue.icon}</span>
                                        <span>{venue.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="control-group">
                            <label>Guest Count: {guestCount}</label>
                            <input
                                type="range"
                                min="20"
                                max="300"
                                value={guestCount}
                                onChange={(e) => setGuestCount(parseInt(e.target.value))}
                                className="slider"
                            />
                            <div className="slider-labels">
                                <span>20</span>
                                <span>300</span>
                            </div>
                        </div>

                        <button
                            className="btn-primary generate-btn"
                            onClick={generateLayout}
                            disabled={isGenerating}
                        >
                            {isGenerating ? 'Generating...' : <>Generate Layout <SparkleIcon /></>}
                        </button>
                    </div>

                    <div className="preview-panel">
                        {!layout && !isGenerating && (
                            <div className="preview-placeholder glass-card">
                                <div className="placeholder-content">
                                    <span className="placeholder-icon"><VenueIcon /></span>
                                    <h3>3D Venue Preview</h3>
                                    <p>Configure your venue details and generate a layout to see the 3D visualization</p>
                                </div>
                            </div>
                        )}

                        {isGenerating && (
                            <div className="preview-placeholder glass-card">
                                <div className="placeholder-content">
                                    <div className="spinner"></div>
                                    <h3>Creating Your Layout...</h3>
                                    <p>AI is designing the optimal arrangement for your venue</p>
                                </div>
                            </div>
                        )}

                        {layout && !isGenerating && (
                            <div className="layout-result slide-up">
                                <div className="venue-3d glass-card">
                                    <div className="mock-3d">
                                        <div className="venue-grid-display">
                                            <div className="stage-area"><MusicIcon /> Stage</div>
                                            <div className="tables-area">
                                                {Array.from({ length: Math.min(layout.tables, 12) }).map((_, i) => (
                                                    <div key={i} className="table-icon"><div style={{ width: '20px', height: '20px', border: '2px solid currentColor', borderRadius: '50%' }}></div></div>
                                                ))}
                                            </div>
                                            <div className="dance-floor"><MusicIcon /> Dance Floor</div>
                                            <div className="bar-area"><DrinkIcon /> Bar</div>
                                        </div>
                                        <p className="view-label">Bird's Eye View</p>
                                    </div>
                                </div>

                                <div className="layout-details glass-card">
                                    <h3>Layout Specifications</h3>
                                    <ul>
                                        {layout.features.map((feature, idx) => (
                                            <li key={idx}>
                                                <span className="check-icon"><CheckIcon /></span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="action-buttons">
                                        <button className="btn-primary">Export Floor Plan</button>
                                        <button className="btn-secondary">Customize Layout</button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VenueLayout
