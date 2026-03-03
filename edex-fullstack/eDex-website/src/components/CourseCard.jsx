import React from 'react';

const CourseCard = ({
    id,
    image,
    category,
    title,
    rating = 5,
    reviews_count = 0,
    price,
    categoryColor = '#1E90FF80',
    isActive = false,
    onBuy
}) => {
    return (
        <div style={{
            ...cardStyles.card,
            border: isActive ? '2px solid #FFA337' : '2px solid #F1F2F4',
            transform: isActive ? 'scale(1.03) translateY(-10px)' : 'scale(1) translateY(0)',
            boxShadow: isActive
                ? '0px 20px 40px rgba(255, 163, 55, 0.2), 0px 10px 20px rgba(0,0,0,0.05)'
                : cardStyles.card.boxShadow,
            zIndex: isActive ? 10 : 1,
            transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}>
            <div style={{ ...cardStyles.imageContainer, backgroundColor: categoryColor }}>
                <img
                    src={image}
                    alt={title}
                    style={cardStyles.innerImage}
                />
                <span style={cardStyles.badge}>
                    {category}
                </span>
            </div>

            <div style={cardStyles.content}>
                <h3 style={cardStyles.title}>{title}</h3>

                <div style={cardStyles.ratingRow}>
                    <div style={cardStyles.stars}>
                        {[...Array(5)].map((_, i) => (
                            <svg
                                key={i}
                                width="19.5"
                                height="18.76"
                                viewBox="0 0 20 19"
                                fill={i < Math.floor(rating) ? '#FFC27A' : '#E0E0E0'}
                                style={{ marginRight: '2px' }}
                            >
                                <path d="M10 0L12.2451 6.90983H19.5106L13.6327 11.1803L15.8779 18.0902L10 13.8197L4.12215 18.0902L6.36729 11.1803L0.489435 6.90983H7.75486L10 0Z" />
                            </svg>
                        ))}
                    </div>
                    <span style={cardStyles.reviews}>({reviews_count})</span>
                </div>

                <div style={cardStyles.footer}>
                    <span style={cardStyles.price}>$ {price}</span>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onBuy && onBuy(id);
                        }}
                        style={{
                            ...cardStyles.actionBtn,
                            backgroundColor: isActive ? '#FFA337' : '#faf0e5'
                        }}
                    >
                        <i className={`bi bi-${isActive ? 'plus-lg' : 'plus-lg'}`} style={{
                            fontSize: '18px',
                            color: isActive ? '#FFFFFF' : '#FFA337'
                        }}></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

const cardStyles = {
    card: {
        background: '#FFFFFF',
        borderRadius: '24px',
        padding: '16px',
        boxShadow: '0px 4.41px 8.82px rgba(0, 0, 0, 0.007), 0px 10.59px 21.18px rgba(0, 0, 0, 0.01), 0px 19.94px 39.88px rgba(0, 0, 0, 0.013), 0px 35.56px 71.12px rgba(0, 0, 0, 0.015), 0px 66.52px 133.04px rgba(0, 0, 0, 0.018), 0px 159.2px 318.4px rgba(0, 0, 0, 0.025)',
        maxWidth: '312px',
        width: '100%',
        minHeight: '403px',
        height: 'auto',
        fontFamily: "'Public Sans', sans-serif",
        transition: 'transform 0.3s ease',
        cursor: 'pointer',
        border: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },
    imageContainer: {
        position: 'relative',
        width: '100%',
        height: '207px',
        borderRadius: '12px',
        overflow: 'hidden',
    },
    innerImage: {
        position: 'absolute',
        width: '188.54px',
        height: '188.54px',
        top: '10.47px',
        left: '50%',
        transform: 'translateX(-50%)',
        objectFit: 'contain',
    },
    badge: {
        position: 'absolute',
        top: '12px',
        left: '12px',
        padding: '4px 12px',
        borderRadius: '4px',
        background: 'rgba(255, 255, 255, 0.9)',
        fontSize: '14px',
        fontWeight: '600',
        color: '#6D737A',
        zIndex: 2,
    },
    content: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        flex: 1,
    },
    title: {
        fontSize: '18px',
        fontWeight: '600',
        lineHeight: '24px',
        color: '#1B1D1F',
        margin: '8px 0 0 0',
        display: '-webkit-box',
        WebkitLineClamp: '2',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
    },
    ratingRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        marginTop: '4px',
    },
    stars: {
        display: 'flex',
        alignItems: 'center',
        gap: '2px',
    },
    reviews: {
        fontSize: '14px',
        color: '#6D737A',
        fontWeight: '400',
    },
    footer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 'auto',
        paddingTop: '12px',
    },
    price: {
        fontFamily: "'Public Sans', sans-serif",
        fontSize: '20px',
        fontWeight: '700',
        color: '#1B1D1F',
    },
    actionBtn: {
        width: '44px',
        height: '44px',
        borderRadius: '1000px',
        padding: '10px',
        gap: '10px',
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
    }
};

export default CourseCard;
