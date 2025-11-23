import { useState, useRef, useEffect } from 'react'
import { RobotIcon, SparkleIcon } from './Icons'
import './AIChat.css'

function AIChat({ systemPrompt, placeholder = "Ask me anything..." }) {
    const [messages, setMessages] = useState([])
    const [input, setInput] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const messagesEndRef = useRef(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const knowledgeBase = [
        {
            id: 'photography_negotiation',
            keywords: ['photographer', 'photography', 'photos', 'camera', 'images'],
            advice: "Negotiate for value, not just price. Ask for an engagement session to be included rather than a lower hourly rate.",
            reasoning: "Photographers often have fixed overheads but flexible time. Adding a session builds rapport and gets you more product without hurting their bottom line as much as a direct discount.",
            stats: "Average cost: $2,500-$4,500 (8 hours). Engagement sessions are typically valued at $400-$600.",
            followUp: "Have you already received quotes from any photographers?"
        },
        {
            id: 'catering_negotiation',
            keywords: ['catering', 'food', 'menu', 'dinner', 'buffet', 'plated'],
            advice: "Focus on the 'per person' cost and service fees. Ask to waive the cake cutting fee ($1-3/slice) if you book their bar package.",
            reasoning: "Caterers make their highest margins on alcohol. They are often willing to concede on smaller service fees to secure the lucrative bar contract.",
            stats: "Food/Drink is typically 40-50% of the total budget. Service charges range from 18-24%.",
            followUp: "Are you considering a buffet or plated dinner service?"
        },
        {
            id: 'venue_negotiation',
            keywords: ['venue', 'location', 'place', 'hall', 'reception'],
            advice: "Target off-peak dates. A Friday or Sunday wedding can save you 20-30% compared to a Saturday.",
            reasoning: "Venues have zero revenue on unbooked dates. They are highly motivated to fill non-Saturday slots and will offer significant discounts to do so.",
            stats: "Saturday rental: $8k-$15k avg. Friday/Sunday: $5k-$10k avg. (30% savings).",
            followUp: "Do you have a specific season or month in mind?"
        },
        {
            id: 'floral_negotiation',
            keywords: ['florist', 'flowers', 'bouquet', 'centerpiece', 'floral'],
            advice: "Repurpose ceremony flowers for the reception. Use the bridal bouquet for the head table and aisle markers for centerpieces.",
            reasoning: "You only spend 30-60 minutes at the ceremony. Paying for separate arrangements for such a short time is inefficient when the flowers are still fresh.",
            stats: "Floral budget: 8-10% of total. Repurposing can save 20-30% of floral costs.",
            followUp: "What are your main wedding colors?"
        },
        {
            id: 'budget_allocation',
            keywords: ['budget', 'cost', 'spend', 'allocation', 'expensive', 'money'],
            advice: "Allocate your budget based on 'Guest Impact'. Put 50% into Venue/Food/Drink, as this determines guest comfort.",
            reasoning: "Guests remember if they were fed well and comfortable. They rarely remember expensive favors or elaborate invites. Prioritize where the experience happens.",
            stats: "Typical breakdown: 50% Venue/Catering, 10-12% Photo/Video, 8-10% Attire, 8-10% Decor/Flowers.",
            followUp: "What is your total estimated budget?"
        },
        {
            id: 'contract_review',
            keywords: ['contract', 'agreement', 'sign', 'legal', 'clause'],
            advice: "Ensure there is a clear 'Force Majeure' clause and a detailed cancellation policy before signing.",
            reasoning: "Unforeseen events (like pandemics or weather) can cancel weddings. Without specific protection, you could lose all deposits even if the event cannot legally happen.",
            stats: "Standard non-refundable deposits are 25-50%. Ensure the remaining balance is not due until 30 days prior.",
            followUp: "Are you reviewing a specific vendor contract right now?"
        }
    ]

    const simulateAIResponse = (userMessage) => {
        const lowerMessage = userMessage.toLowerCase()
        const tokens = lowerMessage.split(/\s+/)

        // Scoring System
        let bestMatch = null
        let highestScore = 0

        knowledgeBase.forEach(topic => {
            let score = 0
            topic.keywords.forEach(keyword => {
                if (lowerMessage.includes(keyword)) score += 2 // Exact phrase match bonus
                if (tokens.includes(keyword)) score += 1
            })

            if (score > highestScore) {
                highestScore = score
                bestMatch = topic
            }
        })

        // Threshold for relevance
        if (highestScore >= 1) {
            return `💡 **Recommendation:** ${bestMatch.advice}\n\n🧠 **Reasoning:** ${bestMatch.reasoning}\n\n📊 **Data:** ${bestMatch.stats}\n\n${bestMatch.followUp}`
        }

        // Fallback for unrecognized intent
        return "I'm analyzing your request rationally. To give you the best advice, could you specify which vendor or budget category you're asking about? (e.g., 'How to save on flowers?' or 'Venue contract tips')"
    }

    const handleSend = () => {
        if (!input.trim()) return

        const userMessage = { role: 'user', content: input }
        setMessages(prev => [...prev, userMessage])
        setInput('')
        setIsTyping(true)

        // Simulate AI thinking time
        setTimeout(() => {
            const aiResponse = {
                role: 'assistant',
                content: simulateAIResponse(input)
            }
            setMessages(prev => [...prev, aiResponse])
            setIsTyping(false)
        }, 1000 + Math.random() * 1000)
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    return (
        <div className="ai-chat glass-card">
            <div className="chat-header">
                <div className="ai-avatar"><RobotIcon /></div>
                <div>
                    <h4>AI Wedding Assistant</h4>
                    <p className="status">Online • Ready to help</p>
                </div>
            </div>

            <div className="chat-messages">
                {messages.length === 0 && (
                    <div className="welcome-message">
                        <p><RobotIcon /> Hello! I'm your AI wedding architect.</p>
                        <p>{systemPrompt || "How can I help you design your dream wedding today?"}</p>
                    </div>
                )}

                {messages.map((msg, idx) => (
                    <div key={idx} className={`message ${msg.role}`}>
                        <div className="message-content">
                            {msg.content}
                        </div>
                    </div>
                ))}

                {isTyping && (
                    <div className="message assistant typing">
                        <div className="message-content">
                            <div className="typing-indicator">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-container">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={placeholder}
                    className="chat-input"
                />
                <button onClick={handleSend} className="btn-primary send-btn">
                    Send <SparkleIcon />
                </button>
            </div>
        </div>
    )
}

export default AIChat
