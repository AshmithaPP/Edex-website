import React, { useState } from 'react';
import InstructorCard from './InstructorCard';

const BestInstructors = () => {
    const instructors = [
        {
            id: 1,
            name: 'Jacob Jones',
            title: 'UI-UX Design Expert',
            image: '/BestIns1.png' // Placeholder
        },
        {
            id: 2,
            name: 'Jacob Jones',
            title: 'Social Media Expert',
            image: '/BestIns2.png' // Placeholder
        },
        {
            id: 3,
            name: 'Jacob Jones',
            title: 'Business Idea Expert',
            image: '/BestIns3.png' // Placeholder
        },
        {
            id: 4,
            name: 'Jacob Jones',
            title: 'Photography Expert',
            image: '/BestIns4.png' // Placeholder
        }
    ];

    const [activeIndex, setActiveIndex] = useState(0);
    const [cardsToShow, setCardsToShow] = useState(4);
    const [isMobile, setIsMobile] = useState(false);

    React.useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            if (width < 576) {
                setCardsToShow(1);
                setIsMobile(true);
            } else if (width < 992) {
                setCardsToShow(2);
                setIsMobile(true);
            } else if (width < 1400) {
                setCardsToShow(3);
                setIsMobile(false);
            } else {
                setCardsToShow(4);
                setIsMobile(false);
            }
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const nextSlide = () => {
        setActiveIndex((prev) => (prev < instructors.length - cardsToShow ? prev + 1 : 0));
    };

    const prevSlide = () => {
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : instructors.length - cardsToShow));
    };

    return (
        <section style={styles.section}>
            <div className="container" style={styles.container}>
                {/* Header Section */}
                <div style={styles.header}>
                    <h2 style={{
                        ...styles.heading,
                        fontSize: isMobile ? '32px' : '56px',
                        lineHeight: isMobile ? '40px' : '72px'
                    }}>
                        Our Best <span style={styles.highlight}>Instructor</span>
                    </h2>
                    <p style={styles.subtext}>
                        Various versions have evolved over the years, sometimes by accident,
                    </p>
                </div>

                {/* Carousel Container */}
                <div style={styles.carouselWrapper}>
                    {/* Left Navigation Arrow */}
                    <div style={{
                        ...styles.navContainerLeft,
                        left: isMobile ? '10px' : '-35px'
                    }}>
                        <button style={styles.navBtn} onClick={prevSlide}>
                            <i className="bi bi-chevron-left" style={styles.navIcon}></i>
                        </button>
                    </div>

                    {/* Cards Container */}
                    <div style={styles.cardTrack}>
                        {instructors.map((instructor, index) => (
                            <div key={instructor.id} style={{
                                ...styles.cardWrapper,
                                display: index >= activeIndex && index < activeIndex + cardsToShow ? 'block' : 'none'
                            }}>
                                <InstructorCard
                                    {...instructor}
                                    isActive={index === activeIndex}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Right Navigation Arrow */}
                    <div style={{
                        ...styles.navContainerRight,
                        right: isMobile ? '10px' : '35px',
                    }}>
                        <button
                            style={{
                                ...styles.navBtn,
                                ...styles.navBtnRight
                            }}
                            onClick={nextSlide}
                        >
                            <i className="bi bi-chevron-right" style={styles.navIcon}></i>
                        </button>
                    </div>
                </div>

                {/* Pagination Dots */}
                <div style={styles.pagination}>
                    {[...Array(5)].map((_, i) => (
                        <span
                            key={i}
                            onClick={() => setActiveIndex(i % instructors.length)}
                            style={{
                                ...styles.dot,
                                backgroundColor: i === activeIndex ? '#FFB800' : '#D9D9D9'
                            }}
                        ></span>
                    ))}
                </div>
            </div>
        </section>
    );
};

const styles = {
    section: {
        padding: '100px 0',
        backgroundColor: '#F9FAFB', // Off-white/light grey for shadow contrast
        fontFamily: "'Public Sans', sans-serif",
        overflow: 'hidden',
    },
    container: {
        maxWidth: '1360px', // Increased to fit 4 cards (1320px) + padding
        margin: '0 auto',
        padding: '0 16px',
        position: 'relative',
    },
    header: {
        marginBottom: '16px', // Further reduced space
        textAlign: 'left',
        width: '100%',
    },
    heading: {
        fontSize: '56px',
        fontWeight: '600',
        lineHeight: '72px',
        color: '#1B1D1F',
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'flex-end',
    },
    highlight: {
        color: '#3461FD',
        marginLeft: '12px',
    },
    subtext: {
        fontSize: '20px',
        fontWeight: '400',
        lineHeight: '28px',
        color: '#6D737A',
        margin: 0,
        display: 'flex',
        alignItems: 'flex-end',
    },
    carouselWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        marginTop: '0',
        overflow: 'visible', // Changed to visible - CRITICAL for shadows
        padding: '30px 20px',
        marginLeft: '-20px',
        width: 'calc(100% + 40px)',
    },
    navContainerLeft: {
        position: 'absolute',
        left: '-20px',   // changed
        zIndex: 10,
        top: '50%',
        transform: 'translateY(-50%)',
    },

    navContainerRight: {
        position: 'absolute',
        right: '-20px',  // changed
        zIndex: 10,
        top: '50%',
        transform: 'translateY(-50%)',
    },
    navBtn: {
        width: '44px',
        height: '44px',
        borderRadius: '1000px',
        backgroundColor: '#FFFFFF',
        border: '1px solid #E0E0E0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)',
        color: '#9D9D9D',
        transition: 'all 0.3s ease',
        padding: '10px',
        gap: '10px',
    },
    navIcon: {
        fontSize: '24px',
        width: '24px',
        height: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    navBtnRight: {
        background: 'linear-gradient(180deg, #FFC27A 0%, #FFA337 100%)',
        border: 'none',
        color: '#FFFFFF',
        boxShadow: '0px 8px 16px rgba(255, 163, 55, 0.3)',
    },
    cardTrack: {
        display: 'flex',
        gap: '24px',
        justifyContent: 'flex-start',
        width: '100%',
    },
    cardWrapper: {
        flex: '0 0 auto',
    },
    pagination: {
        display: 'flex',
        justifyContent: 'center',
        gap: '12px',
        marginTop: '60px',
    },
    dot: {
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        backgroundColor: '#D9D9D9',
        cursor: 'pointer',
        transition: 'background-color 0.3s ease',
    },
};

export default BestInstructors;
