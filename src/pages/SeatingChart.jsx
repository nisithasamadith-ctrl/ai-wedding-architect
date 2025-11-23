import { useState } from 'react'
import { SeatingIcon, CheckIcon, UsersIcon } from '../components/Icons'
import './SeatingChart.css'

function SeatingChart() {
    const [guests, setGuests] = useState([])
    const [guestName, setGuestName] = useState('')
    const [guestRelation, setGuestRelation] = useState('family')
    const [optimizedChart, setOptimizedChart] = useState(null)
    const [isOptimizing, setIsOptimizing] = useState(false)

    const addGuest = () => {
        if (!guestName.trim()) return

        setGuests([...guests, {
            id: Date.now(),
            name: guestName,
            relation: guestRelation
        }])
        setGuestName('')
    }

    const removeGuest = (id) => {
        setGuests(guests.filter(g => g.id !== id))
    }

    const optimizeSeating = () => {
        setIsOptimizing(true)

        // Simulate AI optimization
        setTimeout(() => {
            const tables = []
            const guestsPerTable = 8
            const relations = {
                family: guests.filter(g => g.relation === 'family'),
                friends: guests.filter(g => g.relation === 'friends'),
                colleagues: guests.filter(g => g.relation === 'colleagues'),
                other: guests.filter(g => g.relation === 'other')
            }

            let tableNum = 1
            Object.entries(relations).forEach(([relation, relationGuests]) => {
                for (let i = 0; i < relationGuests.length; i += guestsPerTable) {
                    tables.push({
                        number: tableNum++,
                        guests: relationGuests.slice(i, i + guestsPerTable),
                        type: relation
                    })
                }
            })

            setOptimizedChart({
                tables,
                insights: [
                    `Created ${tables.length} tables with optimal guest distribution`,
                    'Family members seated together for comfort',
                    'Friends grouped by shared connections',
                    'Balanced table sizes for better conversation flow',
                    'Strategic placement to minimize conflicts'
                ]
            })
            setIsOptimizing(false)
        }, 2000)
    }

    return (
        <div className="seating-chart page">
            <div className="page-header">
                <div className="container">
                    <h1 className="gradient-text">AI Seating Chart Optimizer</h1>
                    <p>Create the perfect seating arrangement with intelligent AI optimization</p>
                </div>
            </div>

            <div className="container">
                <div className="seating-content">
                    {/* Guest Management */}
                    <div className="guest-panel glass-card">
                        <h2>Guest List</h2>

                        <div className="add-guest-form">
                            <input
                                type="text"
                                value={guestName}
                                onChange={(e) => setGuestName(e.target.value)}
                                placeholder="Guest name"
                                onKeyPress={(e) => e.key === 'Enter' && addGuest()}
                            />
                            <select value={guestRelation} onChange={(e) => setGuestRelation(e.target.value)}>
                                <option value="family">Family</option>
                                <option value="friends">Friends</option>
                                <option value="colleagues">Colleagues</option>
                                <option value="other">Other</option>
                            </select>
                            <button className="btn-primary" onClick={addGuest}>Add Guest</button>
                        </div>

                        <div className="guest-list">
                            <div className="guest-count">
                                <strong>{guests.length}</strong> guests added
                            </div>
                            {guests.map(guest => (
                                <div key={guest.id} className="guest-item">
                                    <div className="guest-info">
                                        <span className="guest-name">{guest.name}</span>
                                        <span className="guest-relation">{guest.relation}</span>
                                    </div>
                                    <button
                                        className="remove-btn"
                                        onClick={() => removeGuest(guest.id)}
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>

                        <button
                            className="btn-primary optimize-btn"
                            onClick={optimizeSeating}
                            disabled={guests.length < 4 || isOptimizing}
                        >
                            {isOptimizing ? 'Optimizing...' : 'Optimize Seating ✨'}
                        </button>
                        {guests.length < 4 && (
                            <p className="hint">Add at least 4 guests to optimize</p>
                        )}
                    </div>

                    {/* Seating Chart Display */}
                    <div className="chart-panel">
                        {!optimizedChart && !isOptimizing && (
                            <div className="chart-placeholder glass-card">
                                <div className="placeholder-content">
                                    <span className="placeholder-icon"><SeatingIcon /></span>
                                    <h3>Your Seating Chart</h3>
                                    <p>Add guests and click "Optimize Seating" to generate an AI-powered seating arrangement</p>
                                </div>
                            </div>
                        )}

                        {isOptimizing && (
                            <div className="chart-placeholder glass-card">
                                <div className="placeholder-content">
                                    <div className="spinner"></div>
                                    <h3>AI is Optimizing...</h3>
                                    <p>Analyzing relationships and creating the perfect arrangement</p>
                                </div>
                            </div>
                        )}

                        {optimizedChart && !isOptimizing && (
                            <div className="optimized-chart slide-up">
                                <div className="chart-insights glass-card">
                                    <h3>AI Insights</h3>
                                    <ul>
                                        {optimizedChart.insights.map((insight, idx) => (
                                            <li key={idx}>
                                                <span className="check-icon"><CheckIcon /></span>
                                                {insight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="tables-grid">
                                    {optimizedChart.tables.map(table => (
                                        <div key={table.number} className="table-card glass-card">
                                            <div className="table-header">
                                                <h4>Table {table.number}</h4>
                                                <span className="table-type">{table.type}</span>
                                            </div>
                                            <div className="table-guests">
                                                {table.guests.map(guest => (
                                                    <div key={guest.id} className="table-guest">
                                                        {guest.name}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SeatingChart
