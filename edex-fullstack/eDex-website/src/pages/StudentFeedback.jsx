import React, { useState } from 'react';
import FeedbackCard from '../components/FeedbackCard';

const StudentFeedback = () => {
    const feedbackList = [
        {
            id: 1,
            name: 'Guy Hawkins',
            title: 'UI-UX Designer',
            image: '/student1.png', // Using existing profile images as placeholders
            feedback: 'Ut pharetra ipsum nec leo blandit, sit amet tincidunt eros pharetra. Nam sed imperdiet turpis. In hac habitasse platea dictumst. Praesent nulla massa, hendrerit vestibulum gravida in, feugiat auctor felis.'
        },
        {
            id: 2,
            name: 'Guy Hawkins',
            title: 'UI-UX Designer',
            image: '/student2.png',
            feedback: 'Ut pharetra ipsum nec leo blandit, sit amet tincidunt eros pharetra. Nam sed imperdiet turpis. In hac habitasse platea dictumst. Praesent nulla massa, hendrerit vestibulum gravida in, feugiat auctor felis.'
        },
        {
            id: 3,
            name: 'Guy Hawkins',
            title: 'UI-UX Designer',
            image: '/student3.png',
            feedback: 'Ut pharetra ipsum nec leo blandit, sit amet tincidunt eros pharetra. Nam sed imperdiet turpis. In hac habitasse platea dictumst. Praesent nulla massa, hendrerit vestibulum gravida in, feugiat auctor felis.'
        },

    ];

    const [activeIndex, setActiveIndex] = useState(0);

    const nextSlide = () => {
        setActiveIndex((prev) => (prev < feedbackList.length - 1 ? prev + 1 : 0));
    };

    const prevSlide = () => {
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : feedbackList.length - 1));
    };

    return (
        <section style={styles.section}>
            <div className="container" style={styles.container}>
                {/* Header Section */}
                <div style={styles.header}>
                    <h2 style={styles.heading}>
                        Student <span style={styles.highlight}>Feedback</span>
                    </h2>
                    <p style={styles.subtext}>
                        Various versions have evolved over the years, sometimes by accident,
                    </p>
                </div>

                {/* Carousel Container */}
                <div style={styles.carouselWrapper}>
                    {/* Left Navigation Arrow */}
                    <div style={styles.navContainerLeft}>
                        <button style={styles.navBtn} onClick={prevSlide}>
                            <i className="bi bi-chevron-left" style={styles.navIcon}></i>
                        </button>
                    </div>

                    {/* Cards Container */}
                    <div style={styles.cardTrack}>
                        {feedbackList.map((item, index) => (
                            <div key={item.id} style={{
                                ...styles.cardWrapper,
                                display: index >= activeIndex && index < activeIndex + 3 ? 'block' : 'none'
                            }}>
                                <FeedbackCard {...item} />
                            </div>
                        ))}
                    </div>

                    {/* Right Navigation Arrow */}
                    <div style={styles.navContainerRight}>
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
                            onClick={() => setActiveIndex(i % feedbackList.length)}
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
        backgroundColor: '#F3F0FF', // Light purple background as seen in image
        fontFamily: "'Public Sans', sans-serif",
        overflow: 'hidden',
    },
    container: {
        maxWidth: '1360px',
        margin: '0 auto',
        padding: '0 16px',
        position: 'relative',
    },
    header: {
        marginBottom: '32px', // Reduced space
        textAlign: 'left',
        paddingLeft: '0',
    },
    heading: {
        fontSize: '56px',
        fontWeight: '600',
        lineHeight: '72px',
        color: '#1B1D1F',
        margin: '0 0 16px 0',
    },
    highlight: {
        color: '#3461FD',
    },
    subtext: {
        fontSize: '20px',
        fontWeight: '400',
        lineHeight: '28px',
        color: '#6D737A',
        margin: 0,
    },
    carouselWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        marginTop: '0',
        overflow: 'visible',
        padding: '20px 0',
    },
    cardTrack: {
        display: 'flex',
        gap: '24px',
        justifyContent: 'center',
        width: '100%',
    },
    cardWrapper: {
        flex: '0 0 auto',
    },
    navContainerLeft: {
        position: 'absolute',
        left: '-60px',
        zIndex: 10,
        top: '50%',
        transform: 'translateY(-50%)',
    },
    navContainerRight: {
        position: 'absolute',
        right: '-60px',
        zIndex: 10,
        top: '50%',
        transform: 'translateY(-50%)',
    },
    navBtn: {
        width: '48px',
        height: '48px',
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
    },
    navIcon: {
        fontSize: '24px',
    },
    navBtnRight: {
        background: 'linear-gradient(180deg, #FFC27A 0%, #FFA337 100%)',
        border: 'none',
        color: '#FFFFFF',
        boxShadow: '0px 8px 16px rgba(255, 163, 55, 0.3)',
    },
    pagination: {
        display: 'flex',
        justifyContent: 'center',
        gap: '12px',
        marginTop: '60px',
    },
    dot: {
        width: '12px',
        height: '12px',
        borderRadius: '50%',
        backgroundColor: '#D9D9D9',
        cursor: 'pointer',
        transition: 'background-color 0.3s ease',
    },
};

export default StudentFeedback;
