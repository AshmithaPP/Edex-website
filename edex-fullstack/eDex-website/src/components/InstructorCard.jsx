import React from 'react';

const InstructorCard = ({ image, name, title }) => {
    return (
        <div style={styles.card}>
            <div style={styles.imageContainer}>
                <img src={image} alt={name} style={styles.image} />
            </div>
            <div style={styles.content}>
                <h3 style={styles.name}>{name}</h3>
                <p style={styles.title}>{title}</p>
            </div>
        </div>
    );
};

const styles = {
    card: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '16px',
        gap: '10px',
        maxWidth: '312px',
        width: '100%',
        minHeight: '370px',
        height: 'auto',
        background: '#FFFFFF',
        boxShadow: '0px 3px 18px 0px rgba(0, 0, 0, 0.15)',
        borderRadius: '24px',
        flex: 'none',
        order: 0,
        flexGrow: 0,
        fontFamily: "'Public Sans', sans-serif",
    },
    imageContainer: {
        width: '100%',
        height: '264px',
        borderRadius: '12px',
        overflow: 'hidden',
        background: '#F5F5F5', // Placeholder bg
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
    content: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
        width: '100%',
    },
    name: {
        width: '100%',
        height: '28px',
        fontFamily: "'Public Sans', sans-serif",
        fontStyle: 'normal',
        fontWeight: 400,
        fontSize: '20px',
        lineHeight: '28px',
        textAlign: 'center',
        color: '#1B1D1F',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        margin: 0,
    },
    title: {
        width: '100%',
        height: '24px',
        fontFamily: "'Public Sans', sans-serif",
        fontStyle: 'normal',
        fontWeight: 400,
        fontSize: '16px',
        lineHeight: '24px',
        textAlign: 'center',
        color: '#6D737A',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        margin: 0,
    },
};

export default InstructorCard;
