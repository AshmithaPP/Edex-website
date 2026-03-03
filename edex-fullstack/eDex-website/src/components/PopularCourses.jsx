import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CourseCard from './CourseCard';

const PopularCourses = ({ courses, user, refreshCourses, refreshCart }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [displayIndex, setDisplayIndex] = useState(0);
    const [cardsToShow, setCardsToShow] = useState(4);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            let newCardsToShow = 4;
            if (width < 576) {
                newCardsToShow = 1;
                setIsMobile(true);
            } else if (width < 992) {
                newCardsToShow = 2;
                setIsMobile(true);
            } else if (width < 1400) {
                newCardsToShow = 3;
                setIsMobile(false);
            } else {
                newCardsToShow = 4;
                setIsMobile(false);
            }
            setCardsToShow(newCardsToShow);

            // Adjust displayIndex to keep activeIndex in view after resize
            setDisplayIndex(prev => {
                const maxDisplay = Math.max(0, (courses?.length || 0) - newCardsToShow);
                if (activeIndex < prev) return Math.min(activeIndex, maxDisplay);
                if (activeIndex >= prev + newCardsToShow) return Math.min(activeIndex - newCardsToShow + 1, maxDisplay);
                return Math.min(prev, maxDisplay);
            });
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [activeIndex, courses?.length]);

    const handleBuy = async (courseId) => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert("Please login to buy a course");
            return;
        }
        try {
            await axios.post('http://localhost:5000/api/cart', {
                courseId: courseId
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (refreshCart) refreshCart();
            alert("Course added to cart!");
        } catch (err) {
            console.error("Cart error:", err);
            alert(err.response?.data?.message || "Error adding to cart");
        }
    };

    const getCategoryStyles = (index) => {
        const stylesList = [
            { category: 'HTML', color: '#1E90FF20', badgeColor: '#1E90FF' },
            { category: 'Design', color: '#FFA33720', badgeColor: '#FFA337' },
            { category: 'Business', color: '#9B51E020', badgeColor: '#9B51E0' },
            { category: 'Business', color: '#56CCF220', badgeColor: '#56CCF2' }
        ];
        return stylesList[index % stylesList.length];
    };

    const nextSlide = () => {
        if (activeIndex < courses.length - 1) {
            const newIndex = activeIndex + 1;
            setActiveIndex(newIndex);

            // If the next card is beyond the current view, scroll
            if (newIndex >= displayIndex + cardsToShow) {
                setDisplayIndex(prev => Math.min(prev + 1, courses.length - cardsToShow));
            }
        }
    };

    const prevSlide = () => {
        if (activeIndex > 0) {
            const newIndex = activeIndex - 1;
            setActiveIndex(newIndex);

            // If the previous card is before the current view, scroll
            if (newIndex < displayIndex) {
                setDisplayIndex(prev => Math.max(0, prev - 1));
            }
        }
    };

    return (
        <section style={styles.section}>
            <div style={styles.container}>
                <div style={styles.header}>
                    <h2 style={styles.title}>Most <span style={{ color: '#3461FD' }}>Popular Course</span></h2>
                    <p style={styles.subtitle}>Various versions have evolved over the years, sometimes by accident,</p>
                </div>

                <div style={styles.carouselContainer}>
                    <button
                        style={{ ...styles.navBtnLeft, opacity: activeIndex === 0 ? 0.5 : 1 }}
                        onClick={prevSlide}
                        disabled={activeIndex === 0}
                    >
                        <i className="bi bi-chevron-left"></i>
                    </button>

                    <div style={styles.viewport}>
                        <div style={{
                            ...styles.slider,
                            width: `${(courses.length * 100) / cardsToShow}%`,
                            transform: `translateX(-${(displayIndex * 100) / courses.length}%)`,
                        }}>
                            {courses.map((course, idx) => {
                                const catStyle = getCategoryStyles(idx);
                                return (
                                    <div key={course.id} style={{
                                        ...styles.slideItem,
                                        flex: `0 0 ${100 / courses.length}%`
                                    }}>
                                        <CourseCard
                                            {...course}
                                            category={catStyle.category}
                                            categoryColor={catStyle.color}
                                            isActive={idx === activeIndex}
                                            onBuy={handleBuy}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <button
                        style={{ ...styles.navBtnRight, opacity: activeIndex >= courses.length - 1 ? 0.5 : 1 }}
                        onClick={nextSlide}
                        disabled={activeIndex >= courses.length - 1}
                    >
                        <i className="bi bi-chevron-right"></i>
                    </button>
                </div>

                <div style={styles.pagination}>
                    {courses.slice(0, Math.min(5, courses.length)).map((_, i) => (
                        <span
                            key={i}
                            onClick={() => {
                                setActiveIndex(i);
                                // Ensure displayIndex shows the clicked item
                                if (i < displayIndex) {
                                    setDisplayIndex(i);
                                } else if (i >= displayIndex + cardsToShow) {
                                    setDisplayIndex(i - cardsToShow + 1);
                                }
                            }}
                            style={{
                                ...styles.dot,
                                backgroundColor: i === activeIndex ? '#FFA337' : '#D9D9D9'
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
        padding: '80px 0',
        backgroundColor: '#FFFFFF',
        fontFamily: "'Public Sans', sans-serif",
    },
    container: {
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 20px',
        position: 'relative'
    },
    header: {
        marginBottom: '48px',
        textAlign: 'left',
    },
    title: {
        fontSize: '48px',
        fontWeight: '700',
        color: '#1B1D1F',
        margin: '0 0 12px 0',
    },
    subtitle: {
        fontSize: '18px',
        color: '#6D737A',
        margin: 0,
        maxWidth: '600px'
    },
    carouselContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        position: 'relative'
    },
    viewport: {
        flex: 1,
        overflow: 'hidden',
        padding: '20px 20px',
        margin: '-20px -10px'
    },
    slider: {
        display: 'flex',
        transition: 'transform 0.5s ease-in-out',
        width: '100%'
    },
    slideItem: {
        paddingRight: '24px',
        boxSizing: 'border-box',
        transition: 'all 0.4s ease'
    },
    navBtnLeft: {
        position: 'relative',
        zIndex: 10,
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        backgroundColor: '#FFF',
        border: '1px solid #F1F2F4',
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
    },
    navBtnRight: {
        position: 'relative',
        zIndex: 10,
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        backgroundColor: '#FFA337',
        border: 'none',
        color: '#FFF',
        boxShadow: '0 4px 12px rgba(255,163,55,0.3)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
    },
    pagination: {
        display: 'flex',
        justifyContent: 'center',
        gap: '8px',
        marginTop: '40px'
    },
    dot: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        cursor: 'pointer'
    }
};

export default PopularCourses;
