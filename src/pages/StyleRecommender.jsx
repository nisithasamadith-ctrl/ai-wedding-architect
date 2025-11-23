import { useState } from 'react'
import { SparkleIcon } from '../components/Icons'
import './StyleRecommender.css'

function StyleRecommender() {
    const [answers, setAnswers] = useState({})
    const [recommendations, setRecommendations] = useState(null)
    const [currentStep, setCurrentStep] = useState(0)

    const questions = [
        {
            id: 'type',
            question: 'What are you looking for?',
            options: ['Wedding Dress', 'Suit/Tuxedo', 'Both']
        },
        {
            id: 'style',
            question: 'What style appeals to you?',
            options: ['Classic & Timeless', 'Modern & Sleek', 'Romantic & Whimsical', 'Bold & Dramatic']
        },
        {
            id: 'venue',
            question: 'What type of venue?',
            options: ['Formal Ballroom', 'Outdoor Garden', 'Beach', 'Rustic Barn', 'Modern Loft']
        },
        {
            id: 'season',
            question: 'Wedding season?',
            options: ['Spring', 'Summer', 'Fall', 'Winter']
        }
    ]

    const handleAnswer = (questionId, answer) => {
        setAnswers({ ...answers, [questionId]: answer })
        if (currentStep < questions.length - 1) {
            setCurrentStep(currentStep + 1)
        }
    }

    const generateRecommendations = () => {
        const recs = {
            dress: {
                style: 'A-Line Lace Gown',
                description: 'Elegant A-line silhouette with delicate lace details, perfect for your classic style and venue choice.',
                features: ['Off-shoulder neckline', 'Flowing train', 'Intricate lace appliqués', 'Ivory with champagne undertones'],
                image: 'C:/Users/NISIT/.gemini/antigravity/brain/a308e739-aec4-47d6-ae1d-8d6b9d6abbea/luxury_wedding_dress_1763818598725.png'
            },
            suit: {
                style: 'Classic Navy Tuxedo',
                description: 'Timeless navy tuxedo with modern tailoring, complementing the elegant aesthetic.',
                features: ['Peak lapel', 'Slim fit cut', 'Satin details', 'Rose gold accessories']
            }
        }
        setRecommendations(recs)
    }

    return (
        <div className="style-recommender page">
            <div className="page-header">
                <div className="container">
                    <h1 className="gradient-text">AI Style Recommender</h1>
                    <p>Discover your perfect wedding attire with personalized AI recommendations</p>
                </div>
            </div>

            <div className="container">
                <div className="recommender-content">
                    {!recommendations ? (
                        <div className="quiz-section glass-card">
                            <div className="quiz-progress">
                                <div className="progress-bar">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                                    ></div>
                                </div>
                                <p>Question {currentStep + 1} of {questions.length}</p>
                            </div>

                            <div className="question-card">
                                <h2>{questions[currentStep].question}</h2>
                                <div className="options-grid">
                                    {questions[currentStep].options.map((option, idx) => (
                                        <button
                                            key={idx}
                                            className={`option-btn ${answers[questions[currentStep].id] === option ? 'selected' : ''}`}
                                            onClick={() => handleAnswer(questions[currentStep].id, option)}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {Object.keys(answers).length === questions.length && (
                                <button className="btn-primary generate-btn" onClick={generateRecommendations}>
                                    Get My Recommendations <SparkleIcon />
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="recommendations-section">
                            <div className="recommendation-card glass-card slide-up">
                                <div className="rec-header">
                                    <h2>Your Perfect Dress</h2>
                                    <span className="match-badge">95% Match</span>
                                </div>
                                <div className="rec-content">
                                    <div className="rec-image">
                                        <img src={recommendations.dress.image} alt="Recommended dress" />
                                    </div>
                                    <div className="rec-details">
                                        <h3>{recommendations.dress.style}</h3>
                                        <p>{recommendations.dress.description}</p>
                                        <h4>Key Features:</h4>
                                        <ul>
                                            {recommendations.dress.features.map((feature, idx) => (
                                                <li key={idx}>{feature}</li>
                                            ))}
                                        </ul>
                                        <div className="rec-actions">
                                            <button className="btn-primary">Save to Favorites</button>
                                            <button className="btn-secondary">Find Similar</button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="recommendation-card glass-card slide-up">
                                <div className="rec-header">
                                    <h2>Matching Suit</h2>
                                    <span className="match-badge">92% Match</span>
                                </div>
                                <div className="rec-content">
                                    <div className="rec-details full-width">
                                        <h3>{recommendations.suit.style}</h3>
                                        <p>{recommendations.suit.description}</p>
                                        <h4>Key Features:</h4>
                                        <ul>
                                            {recommendations.suit.features.map((feature, idx) => (
                                                <li key={idx}>{feature}</li>
                                            ))}
                                        </ul>
                                        <div className="rec-actions">
                                            <button className="btn-primary">Save to Favorites</button>
                                            <button className="btn-secondary">Find Similar</button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button className="btn-secondary restart-btn" onClick={() => {
                                setRecommendations(null)
                                setAnswers({})
                                setCurrentStep(0)
                            }}>
                                Start Over
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default StyleRecommender
