import React from 'react';

const FeedbackCard = ({ image, name, title, feedback }) => {
    return (
        <div style={styles.card}>
            {/* Header: Profile + Quote */}
            <div style={styles.header}>
                <div style={styles.profileInfo}>
                    <div style={styles.imageWrapper}>
                        <img src={image} alt={name} style={styles.profileImg} />
                    </div>
                    <div style={styles.textWrapper}>
                        <h4 style={styles.name}>{name}</h4>
                        <p style={styles.subtext}>{title}</p>
                    </div>
                </div>
                <div style={styles.quoteWrapper}>
                    <img src="/quotes.png" alt="quote icon" style={styles.quoteImg} />
                </div>
            </div>

            {/* Feedback Content */}
            <p style={styles.feedbackText}>{feedback}</p>
        </div>
    );
};

const styles = {
    card: {
        width: '424px',
        height: '286px',
        backgroundColor: '#FFFFFF',
        borderRadius: '30px',
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.05)',
        fontFamily: "'Public Sans', sans-serif",
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start', // Align with name top
        marginBottom: '20px',
    },
    profileInfo: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
    },
    imageWrapper: {
        width: '70px',
        height: '70px',
        borderRadius: '1000px',
        overflow: 'hidden',
        flexShrink: 0,
    },
    profileImg: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    textWrapper: {
        display: 'flex',
        flexDirection: 'column',
    },
    name: {
        width: '149px',
        height: '32px',
        fontSize: '24px',
        fontWeight: '600',
        lineHeight: '32px',
        color: '#000000',
        margin: 0,
        display: 'flex',
        alignItems: 'flex-end',
        letterSpacing: '0.2%',
    },
    subtext: {
        width: '115px',
        height: '24px',
        fontSize: '16px',
        fontWeight: '400',
        lineHeight: '24px',
        color: '#000000', // Image shows black, but might be slightly grey? Specs say #000000
        margin: 0,
        display: 'flex',
        alignItems: 'flex-end',
    },
    quoteWrapper: {
        width: '40px',
        height: '29px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    quoteImg: {
        width: '100%',
        height: '100%',
        objectFit: 'contain',
    },
    feedbackText: {
        fontSize: '16px',
        fontWeight: '400',
        lineHeight: '24px',
        color: '#6D737A',
        margin: 0,
        textAlign: 'left',
    }
};

export default FeedbackCard;
