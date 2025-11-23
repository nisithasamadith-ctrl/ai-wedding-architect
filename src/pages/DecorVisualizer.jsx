import { useState } from 'react'
import { SparkleIcon, CrownIcon, TreeIcon, FlowerIcon, DiamondIcon, PaletteIcon, CheckIcon } from '../components/Icons'
import './DecorVisualizer.css'

function DecorVisualizer() {
    const [selectedStyle, setSelectedStyle] = useState('modern')
    const [colorPalette, setColorPalette] = useState('rose-gold')
    const [budget, setBudget] = useState('medium')
    const [generatedDesign, setGeneratedDesign] = useState(null)
    const [isGenerating, setIsGenerating] = useState(false)

    const styles = [
        { id: 'modern', name: 'Modern Minimalist', icon: <SparkleIcon /> },
        { id: 'classic', name: 'Classic Elegance', icon: <CrownIcon /> },
        { id: 'rustic', name: 'Rustic Charm', icon: <TreeIcon /> },
        { id: 'bohemian', name: 'Bohemian Romance', icon: <FlowerIcon /> },
        { id: 'luxury', name: 'Luxury Glam', icon: <DiamondIcon /> }
    ]

    const palettes = [
        { id: 'rose-gold', name: 'Rose Gold & Champagne', colors: ['#b76e79', '#f7e7ce', '#ffffff'] },
        { id: 'blush', name: 'Blush & Ivory', colors: ['#ffc2d1', '#fff8f0', '#d4a5a5'] },
        { id: 'navy', name: 'Navy & Gold', colors: ['#1a2a4e', '#d4af37', '#ffffff'] },
        { id: 'sage', name: 'Sage & Cream', colors: ['#9caf88', '#f5f5dc', '#ffffff'] },
        { id: 'burgundy', name: 'Burgundy & Gold', colors: ['#800020', '#d4af37', '#ffffff'] }
    ]

    const handleGenerate = () => {
        setIsGenerating(true)

        // Simulate AI generation with budget-specific recommendations
        setTimeout(() => {
            const paletteInfo = palettes.find(p => p.id === colorPalette)

            const budgetSuggestions = {
                modern: {
                    low: [
                        `DIY geometric centerpieces in ${paletteInfo.name} ($15-25 each)`,
                        'Clear acrylic chair rental ($8-12 per chair)',
                        'Single stem flowers in test tubes ($3-5 per table)',
                        'DIY LED uplighting rental ($50-100 total)',
                        'Concrete planters with succulents as favors ($4-6 each)'
                    ],
                    medium: [
                        `Geometric metal frames with ${paletteInfo.name} florals ($80-120 per centerpiece)`,
                        'Lucite ghost chairs ($15-20 per chair)',
                        'Minimalist orchid stems in glass cylinders ($25-35 per table)',
                        'Professional LED uplighting ($300-500)',
                        'Marble chargers and geometric card holders ($12-18 per setting)'
                    ],
                    high: [
                        `Custom geometric installations in ${paletteInfo.name} ($200-350 per centerpiece)`,
                        'Designer acrylic furniture collection ($2,500-4,000)',
                        'Luxury minimalist florals in designer vessels',
                        'Full venue lighting transformation ($1,500-2,500)',
                        'Custom marble and brass statement pieces'
                    ]
                },
                rustic: {
                    low: [
                        `DIY wooden crates with ${paletteInfo.name} wildflowers ($20-30 per table)`,
                        'Mason jar centerpieces with seasonal blooms ($8-12 per jar)',
                        'String lights rental ($100-200)',
                        'Thrift store vintage finds ($50-100 total)',
                        'Wood slice chargers from craft stores ($2-4 each)'
                    ],
                    medium: [
                        `Reclaimed wood tables with ${paletteInfo.name} accents ($40-60 per table)`,
                        'Wildflower and greenery arrangements ($25-40 per centerpiece)',
                        'Professional Edison bulb installation ($400-700)',
                        'Curated vintage furniture ($500-800)',
                        'Custom wood slice chargers with calligraphy ($8-12 per setting)'
                    ],
                    high: [
                        `Premium reclaimed wood with lush ${paletteInfo.name} florals ($150-250 per table)`,
                        'Designer rustic centerpieces in vintage vessels ($100-180 each)',
                        'Luxury bistro lighting with chandeliers ($1,500-2,500)',
                        'Curated vintage furniture collection ($2,000-3,500)',
                        'Artisan wood elements and custom signage'
                    ]
                },
                classic: {
                    low: [
                        `Tall vases with ${paletteInfo.name} roses ($30-45 per centerpiece)`,
                        'White resin Chiavari chair rental ($6-10 per chair)',
                        'DIY fabric draping with tulle ($200-400)',
                        'Gold-painted candlesticks ($15-25 per table)',
                        'White chargers with gold-rimmed plastic plates ($5-8 per setting)'
                    ],
                    medium: [
                        `Crystal candelabras with ${paletteInfo.name} florals ($80-120 per centerpiece)`,
                        'Roses, peonies, hydrangeas in elegant vessels ($60-90 each)',
                        'Premium Chiavari chairs with satin cushions ($12-18 per chair)',
                        'Professional ceiling draping ($800-1,500)',
                        'Gold chargers with fine china rental ($15-22 per setting)'
                    ],
                    high: [
                        `Luxury crystal chandeliers with ${paletteInfo.name} installations ($250-400 per piece)`,
                        'Opulent tall centerpieces in crystal vessels ($150-250 each)',
                        'Designer Chiavari chairs with custom cushions ($25-35 per chair)',
                        'Full ceiling transformation with lighting ($2,500-4,500)',
                        'Fine bone china and crystal stemware ($30-45 per setting)'
                    ]
                },
                bohemian: {
                    low: [
                        `DIY macramé backdrops in ${paletteInfo.name} ($50-100 materials)`,
                        'Floor cushions and thrifted rugs ($200-400)',
                        'Pampas grass in vintage bottles ($15-25 per arrangement)',
                        'Mix-and-match vintage furniture from thrift stores ($300-600)',
                        'DIY dreamcatchers and woven hangings ($30-50 materials)'
                    ],
                    medium: [
                        `Professional macramé in ${paletteInfo.name} with florals ($400-700)`,
                        'Curated low seating with poufs and rugs ($800-1,200)',
                        'Pampas and dried flowers in eclectic vessels ($40-70 per piece)',
                        'Vintage furniture: velvet sofas, rattan chairs ($1,200-2,000)',
                        'Artisan dreamcatchers and bohemian textiles ($400-700)'
                    ],
                    high: [
                        `Designer macramé with ${paletteInfo.name} florals and crystals ($1,500-2,500)`,
                        'Luxury bohemian lounge with Persian rugs ($2,500-4,000)',
                        'Statement dried flower installations ($120-200 per piece)',
                        'Curated antique and designer furniture ($3,000-5,000)',
                        'Custom textile art and macramé chandeliers'
                    ]
                },
                luxury: {
                    low: [
                        `Faux floral walls in ${paletteInfo.name} (rental $300-600)`,
                        'Velvet runners with gold plastic chargers ($12-18 per table)',
                        'Gold-painted candlesticks with LED candles ($20-35 per centerpiece)',
                        'DIY lounge area with velvet cushions ($400-700)',
                        'String lights with crystal garland ($200-400)'
                    ],
                    medium: [
                        `Fresh floral wall installations in ${paletteInfo.name} ($1,200-2,000)`,
                        'Velvet linens with gold chargers ($25-40 per setting)',
                        'Crystal and gold candelabras with florals ($100-150 per centerpiece)',
                        'Luxury lounge furniture ($1,500-2,500)',
                        'Statement lighting with chandeliers ($1,000-1,800)'
                    ],
                    high: [
                        `Opulent ${paletteInfo.name} floral installations ($5,000-10,000)`,
                        'Premium velvet linens and fine china ($50-80 per setting)',
                        'Designer crystal candelabras with luxury florals ($250-400 per piece)',
                        'Designer furniture collection ($4,000-7,000)',
                        'Full lighting transformation with crystal chandeliers ($3,500-6,000)'
                    ]
                }
            }

            const designs = {
                modern: {
                    image: 'C:/Users/NISIT/.gemini/antigravity/brain/a308e739-aec4-47d6-ae1d-8d6b9d6abbea/modern_wedding_decor_1763818513893.png',
                    suggestions: budgetSuggestions.modern[budget]
                },
                rustic: {
                    image: 'C:/Users/NISIT/.gemini/antigravity/brain/a308e739-aec4-47d6-ae1d-8d6b9d6abbea/rustic_wedding_decor_1763818534419.png',
                    suggestions: budgetSuggestions.rustic[budget]
                },
                classic: {
                    image: 'C:/Users/NISIT/.gemini/antigravity/brain/a308e739-aec4-47d6-ae1d-8d6b9d6abbea/wedding_hero_image_1763818481314.png',
                    suggestions: budgetSuggestions.classic[budget]
                },
                bohemian: {
                    image: 'C:/Users/NISIT/.gemini/antigravity/brain/a308e739-aec4-47d6-ae1d-8d6b9d6abbea/rustic_wedding_decor_1763818534419.png',
                    suggestions: budgetSuggestions.bohemian[budget]
                },
                luxury: {
                    image: 'C:/Users/NISIT/.gemini/antigravity/brain/a308e739-aec4-47d6-ae1d-8d6b9d6abbea/wedding_hero_image_1763818481314.png',
                    suggestions: budgetSuggestions.luxury[budget]
                }
            }

            setGeneratedDesign(designs[selectedStyle])
            setIsGenerating(false)
        }, 2000)
    }

    return (
        <div className="decor-visualizer page">
            <div className="page-header">
                <div className="container">
                    <h1 className="gradient-text">AI Decor Visualizer</h1>
                    <p>Transform your vision into reality with AI-powered decor suggestions</p>
                </div>
            </div>

            <div className="container">
                <div className="visualizer-content">
                    {/* Controls */}
                    <div className="controls-panel glass-card">
                        <h2>Design Your Theme</h2>

                        {/* Style Selection */}
                        <div className="control-group">
                            <label>Wedding Style</label>
                            <div className="style-grid">
                                {styles.map(style => (
                                    <button
                                        key={style.id}
                                        className={`style-option ${selectedStyle === style.id ? 'active' : ''}`}
                                        onClick={() => setSelectedStyle(style.id)}
                                    >
                                        <span className="style-icon">{style.icon}</span>
                                        <span className="style-name">{style.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Color Palette */}
                        <div className="control-group">
                            <label>Color Palette</label>
                            <div className="palette-grid">
                                {palettes.map(palette => (
                                    <button
                                        key={palette.id}
                                        className={`palette-option ${colorPalette === palette.id ? 'active' : ''}`}
                                        onClick={() => setColorPalette(palette.id)}
                                    >
                                        <div className="palette-colors">
                                            {palette.colors.map((color, idx) => (
                                                <div key={idx} className="color-swatch" style={{ background: color }}></div>
                                            ))}
                                        </div>
                                        <span className="palette-name">{palette.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Budget */}
                        <div className="control-group">
                            <label>Budget Range</label>
                            <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                                <option value="low">Budget-Friendly ($5,000 - $15,000)</option>
                                <option value="medium">Moderate ($15,000 - $35,000)</option>
                                <option value="high">Luxury ($35,000+)</option>
                            </select>
                        </div>

                        <button
                            className="btn-primary generate-btn"
                            onClick={handleGenerate}
                            disabled={isGenerating}
                        >
                            {isGenerating ? 'Generating Magic...' : <>Generate Design <SparkleIcon /></>}
                        </button>
                    </div>

                    {/* Preview */}
                    <div className="preview-panel">
                        {!generatedDesign && !isGenerating && (
                            <div className="preview-placeholder glass-card">
                                <div className="placeholder-content">
                                    <span className="placeholder-icon"><PaletteIcon /></span>
                                    <h3>Your Design Preview</h3>
                                    <p>Select your preferences and click "Generate Design" to see AI-powered decor suggestions</p>
                                </div>
                            </div>
                        )}

                        {isGenerating && (
                            <div className="preview-placeholder glass-card">
                                <div className="placeholder-content">
                                    <div className="spinner"></div>
                                    <h3>AI is Creating Your Design...</h3>
                                    <p>Analyzing your preferences and generating personalized suggestions</p>
                                </div>
                            </div>
                        )}

                        {generatedDesign && !isGenerating && (
                            <div className="generated-design slide-up">
                                <div className="design-image glass-card">
                                    <img src={generatedDesign.image} alt="Generated wedding decor" />
                                </div>

                                <div className="design-suggestions glass-card">
                                    <h3>AI Recommendations</h3>
                                    <ul>
                                        {generatedDesign.suggestions.map((suggestion, idx) => (
                                            <li key={idx}>
                                                <span className="check-icon"><CheckIcon /></span>
                                                {suggestion}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="action-buttons">
                                        <button className="btn-primary">Save Design</button>
                                        <button className="btn-secondary" onClick={handleGenerate}>Generate New</button>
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

export default DecorVisualizer
