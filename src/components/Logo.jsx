import React from 'react';

const Logo = ({ variant = 'full' }) => {
    if (variant === 'icon') {
        return (
            <svg width="50" height="50" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#C5A059', stopOpacity: 1 }} />
                        <stop offset="50%" style={{ stopColor: '#E5C585', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#997B36', stopOpacity: 1 }} />
                    </linearGradient>
                </defs>

                {/* Decorative Circle */}
                <circle cx="50" cy="50" r="48" stroke="url(#gold-gradient)" strokeWidth="1.5" fill="none" opacity="0.3" />

                {/* Floral Accents - Top Left */}
                <path d="M25 20 Q20 15 18 12 Q16 10 14 11" stroke="url(#gold-gradient)" strokeWidth="1" fill="none" opacity="0.6" />
                <circle cx="14" cy="11" r="2" fill="url(#gold-gradient)" opacity="0.6" />

                {/* Floral Accents - Top Right */}
                <path d="M75 20 Q80 15 82 12 Q84 10 86 11" stroke="url(#gold-gradient)" strokeWidth="1" fill="none" opacity="0.6" />
                <circle cx="86" cy="11" r="2" fill="url(#gold-gradient)" opacity="0.6" />

                {/* Intertwined A and W */}
                <g transform="translate(50, 50)">
                    {/* Letter A */}
                    <path d="M-15 -15 L-8 5 M-15 -15 L-22 5 M-20 -5 L-10 -5"
                        stroke="url(#gold-gradient)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none" />

                    {/* Letter W */}
                    <path d="M5 -15 L8 5 M8 5 L12 -10 M12 -10 L16 5 M16 5 L19 -15"
                        stroke="url(#gold-gradient)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none" />
                </g>

                {/* Floral Accents - Bottom */}
                <path d="M40 80 Q45 85 50 86 Q55 85 60 80" stroke="url(#gold-gradient)" strokeWidth="1" fill="none" opacity="0.6" />
                <circle cx="50" cy="86" r="2" fill="url(#gold-gradient)" opacity="0.6" />
            </svg>
        );
    }

    return (
        <div className="logo-container" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <svg width="50" height="50" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="gold-gradient-full" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#C5A059', stopOpacity: 1 }} />
                        <stop offset="50%" style={{ stopColor: '#E5C585', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#997B36', stopOpacity: 1 }} />
                    </linearGradient>
                </defs>

                {/* Decorative Circle */}
                <circle cx="50" cy="50" r="48" stroke="url(#gold-gradient-full)" strokeWidth="1.5" fill="none" opacity="0.3" />

                {/* Floral Accents - Top Left */}
                <path d="M25 20 Q20 15 18 12 Q16 10 14 11" stroke="url(#gold-gradient-full)" strokeWidth="1" fill="none" opacity="0.6" />
                <circle cx="14" cy="11" r="2" fill="url(#gold-gradient-full)" opacity="0.6" />

                {/* Floral Accents - Top Right */}
                <path d="M75 20 Q80 15 82 12 Q84 10 86 11" stroke="url(#gold-gradient-full)" strokeWidth="1" fill="none" opacity="0.6" />
                <circle cx="86" cy="11" r="2" fill="url(#gold-gradient-full)" opacity="0.6" />

                {/* Intertwined A and W */}
                <g transform="translate(50, 50)">
                    {/* Letter A */}
                    <path d="M-15 -15 L-8 5 M-15 -15 L-22 5 M-20 -5 L-10 -5"
                        stroke="url(#gold-gradient-full)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none" />

                    {/* Letter W */}
                    <path d="M5 -15 L8 5 M8 5 L12 -10 M12 -10 L16 5 M16 5 L19 -15"
                        stroke="url(#gold-gradient-full)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none" />
                </g>

                {/* Floral Accents - Bottom */}
                <path d="M40 80 Q45 85 50 86 Q55 85 60 80" stroke="url(#gold-gradient-full)" strokeWidth="1" fill="none" opacity="0.6" />
                <circle cx="50" cy="86" r="2" fill="url(#gold-gradient-full)" opacity="0.6" />
            </svg>

            <div className="logo-text" style={{
                fontFamily: 'Cinzel, serif',
                fontWeight: '600',
                fontSize: '1.1rem',
                color: 'var(--black-accent)',
                letterSpacing: '0.08em',
                lineHeight: '1.3'
            }}>
                <div style={{
                    background: 'var(--gradient-text)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontWeight: '700'
                }}>
                    AI WEDDING
                </div>
                <div style={{ fontSize: '0.85rem', letterSpacing: '0.15em', marginTop: '-2px' }}>
                    ARCHITECT
                </div>
            </div>
        </div>
    );
};

export default Logo;
