import { useState } from 'react'
import { InviteIcon, SparkleIcon, FlowerIcon, DiamondIcon, CrownIcon } from '../components/Icons'
import './InvitationGenerator.css'

function InvitationGenerator() {
    const [template, setTemplate] = useState('classic')
    const [coupleNames, setCoupleNames] = useState({ name1: '', name2: '' })
    const [weddingDate, setWeddingDate] = useState('')
    const [venue, setVenue] = useState('')
    const [generatedText, setGeneratedText] = useState('')

    const templates = [
        { id: 'classic', name: 'Classic Elegance', preview: <FlowerIcon /> },
        { id: 'modern', name: 'Modern Minimal', preview: <SparkleIcon /> },
        { id: 'rustic', name: 'Rustic Charm', preview: <DiamondIcon /> },
        { id: 'romantic', name: 'Romantic Script', preview: <CrownIcon /> }
    ]

    const generateInvitation = () => {
        const texts = {
            classic: `Together with their families,\n\n${coupleNames.name1}\n&\n${coupleNames.name2}\n\nrequest the honor of your presence\nat their wedding celebration\n\n${weddingDate}\n${venue}\n\nReception to follow`,
            modern: `${coupleNames.name1} + ${coupleNames.name2}\n\nare getting married\n\n${weddingDate}\n${venue}\n\nJoin us for a celebration of love`,
            rustic: `Join us under the open sky\nas\n\n${coupleNames.name1} & ${coupleNames.name2}\n\nbegin their journey together\n\n${weddingDate}\n${venue}`,
            romantic: `Love is in the air...\n\n${coupleNames.name1}\nand\n${coupleNames.name2}\n\ninvite you to share in their joy\n\n${weddingDate}\n${venue}\n\nCelebrate with us!`
        }
        setGeneratedText(texts[template])
    }

    return (
        <div className="invitation-generator page">
            <div className="page-header">
                <div className="container">
                    <h1 className="gradient-text">AI Invitation Generator</h1>
                    <p>Create beautiful, personalized wedding invitations with AI assistance</p>
                </div>
            </div>

            <div className="container">
                <div className="generator-content">
                    <div className="controls-panel glass-card">
                        <h2>Design Your Invitation</h2>

                        <div className="control-group">
                            <label>Template Style</label>
                            <div className="template-grid">
                                {templates.map(t => (
                                    <button
                                        key={t.id}
                                        className={`template-option ${template === t.id ? 'active' : ''}`}
                                        onClick={() => setTemplate(t.id)}
                                    >
                                        <span className="template-preview">{t.preview}</span>
                                        <span>{t.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="control-group">
                            <label>Couple Names</label>
                            <input
                                type="text"
                                placeholder="First name"
                                value={coupleNames.name1}
                                onChange={(e) => setCoupleNames({ ...coupleNames, name1: e.target.value })}
                            />
                            <input
                                type="text"
                                placeholder="Second name"
                                value={coupleNames.name2}
                                onChange={(e) => setCoupleNames({ ...coupleNames, name2: e.target.value })}
                            />
                        </div>

                        <div className="control-group">
                            <label>Wedding Date</label>
                            <input
                                type="text"
                                placeholder="e.g., June 15, 2025"
                                value={weddingDate}
                                onChange={(e) => setWeddingDate(e.target.value)}
                            />
                        </div>

                        <div className="control-group">
                            <label>Venue</label>
                            <input
                                type="text"
                                placeholder="Venue name and location"
                                value={venue}
                                onChange={(e) => setVenue(e.target.value)}
                            />
                        </div>

                        <button className="btn-primary" onClick={generateInvitation}>
                            Generate Invitation <SparkleIcon />
                        </button>
                    </div>

                    <div className="preview-panel">
                        <div className={`invitation-preview glass-card ${template}`}>
                            <div className="invitation-content">
                                {generatedText ? (
                                    <pre className="invitation-text">{generatedText}</pre>
                                ) : (
                                    <div className="preview-placeholder-text">
                                        <span className="placeholder-icon"><InviteIcon /></span>
                                        <p>Your invitation preview will appear here</p>
                                    </div>
                                )}
                            </div>
                        </div>
                        {generatedText && (
                            <div className="action-buttons">
                                <button className="btn-primary">Download PDF</button>
                                <button className="btn-secondary">Edit Text</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default InvitationGenerator
