import React, { useState } from 'react';

const PopularCategories = () => {
    const [selectedId, setSelectedId] = useState(1);

    const [isMobile, setIsMobile] = useState(false);

    React.useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const categories = [
        { id: 1, name: 'Design', icon: '/icons/PenNib.png' },
        { id: 2, name: 'Development', icon: '/icons/FileHtml.png' },
        { id: 3, name: 'Marketing', icon: '/icons/MicrophoneStage.png' },
        { id: 4, name: 'Business', icon: '/icons/Briefcase.png' },
        { id: 5, name: 'Lifestyle', icon: '/icons/SunHorizon.png' },
        { id: 6, name: 'Photography', icon: '/icons/Camera.png' },
        { id: 7, name: 'Music', icon: '/icons/MusicNote.png' },
        { id: 8, name: 'Data Science', icon: '/icons/Database.png' },
        { id: 9, name: 'Personal Develop', icon: '/icons/Lightbulb.png' },
        { id: 10, name: 'Helth & Fitness', icon: '/icons/Heartbeat.png' },
        { id: 11, name: 'Finance', icon: '/icons/Graph.png' },
        { id: 12, name: 'Teaching', icon: '/icons/Detective.png' },
    ];

    return (
        <section style={styles.section}>
            <div className="container" style={styles.container}>
                <div style={styles.header}>
                    <h2 style={{
                        ...styles.heading,
                        fontSize: isMobile ? '32px' : '56px',
                        lineHeight: isMobile ? '40px' : '72px'
                    }}>
                        Most <span style={styles.highlight}>Popular Category</span>
                    </h2>
                    <p style={styles.subheading}>
                        Various versions have evolved over the years, sometimes by accident,
                    </p>
                </div>

                <div className="row g-4" style={{ ...styles.grid, marginTop: '-25px' }}>
                    {categories.map((cat) => {
                        const isSelected = selectedId === cat.id;
                        return (
                            <div key={cat.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                                <div
                                    onClick={() => setSelectedId(cat.id)}
                                    style={{
                                        ...styles.card,
                                        ...(isSelected ? styles.selectedCard : {})
                                    }}
                                >
                                    <div style={styles.contentLeft}>
                                        <div style={styles.iconContainer}>
                                            <img
                                                src={cat.icon}
                                                alt={cat.name}
                                                style={{
                                                    ...styles.iconImage,
                                                    filter: isSelected ? 'brightness(0)' : 'grayscale(1) opacity(0.6)'
                                                }}
                                            />
                                        </div>
                                        <span style={styles.categoryName}>{cat.name}</span>
                                    </div>
                                    <div style={{
                                        ...styles.arrowContainer,
                                        ...(isSelected ? styles.selectedArrow : styles.unselectedArrow)
                                    }}>
                                        <svg width="12" height="12" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M1 9L9 1M9 1H3M9 1V7"
                                                stroke={isSelected ? "#FFFFFF" : "#FFC27A"}
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

const styles = {
    section: {
        width: '100%',
        minHeight: '642px',
        backgroundColor: '#E7E9EB80', // 50% opacity
        padding: '80px 0',
        fontFamily: "'Public Sans', sans-serif",
    },
    container: {
        maxWidth: '1320px',
    },
    header: {
        marginBottom: '48px',
        paddingLeft: '15px',
    },
    heading: {
        fontSize: '56px',
        fontWeight: '600',
        lineHeight: '72px',
        color: '#1B1D1F',
        marginBottom: '16px',
    },
    highlight: {
        color: '#3461FD',
    },
    subheading: {
        fontSize: '20px',
        fontWeight: '400',
        lineHeight: '28px',
        color: '#6D737A',
        maxWidth: '638px',
    },
    grid: {
        marginTop: '0',
    },
    card: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        height: '76px',
        backgroundColor: '#FFFFFF',
        borderRadius: '22px',
        padding: '16px 24px',
        gap: '10px',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        border: '2px solid transparent',
        boxSizing: 'border-box', // Ensure border doesn't add to dimensions if not matching Figma "Hug" exactly
    },
    selectedCard: {
        borderColor: '#FFC27A',
        boxShadow: '0px 8px 24px rgba(255, 194, 122, 0.4)', // Premium orange glow
    },
    contentLeft: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    iconContainer: {
        width: '38px',
        height: '38px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconImage: {
        width: '38px',
        height: '38px',
        objectFit: 'contain',
        transition: 'filter 0.3s ease',
    },
    categoryName: {
        fontSize: '20px',
        fontWeight: '500',
        lineHeight: '28px',
        color: '#1B1D1F',
        // Removed whiteSpace: 'nowrap' to prevent overflow on mobile
    },
    arrowContainer: {
        width: '44px',
        height: '44px',
        borderRadius: '1000px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '10px',
        flexShrink: 0,
        transition: 'all 0.3s ease',
    },
    selectedArrow: {
        backgroundColor: '#FFC27A',
        border: 'none',
    },
    unselectedArrow: {
        backgroundColor: 'transparent',
        border: 'none',
    },
};

export default PopularCategories;
