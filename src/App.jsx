import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Home from './pages/Home'
import DecorVisualizer from './pages/DecorVisualizer'
import SeatingChart from './pages/SeatingChart'
import InvitationGenerator from './pages/InvitationGenerator'
import VendorChat from './pages/VendorChat'
import StyleRecommender from './pages/StyleRecommender'
import VenueLayout from './pages/VenueLayout'

function App() {
    return (
        <Router>
            <div className="app">
                <Navigation />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/decor" element={<DecorVisualizer />} />
                        <Route path="/seating" element={<SeatingChart />} />
                        <Route path="/invitations" element={<InvitationGenerator />} />
                        <Route path="/vendor-chat" element={<VendorChat />} />
                        <Route path="/style" element={<StyleRecommender />} />
                        <Route path="/venue" element={<VenueLayout />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    )
}

export default App
