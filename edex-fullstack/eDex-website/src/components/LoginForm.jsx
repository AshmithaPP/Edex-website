import React, { useState } from 'react';
import axios from 'axios';

const LoginForm = ({ onLoginSuccess, onClose }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', { email: username, password });
            if (response.data.success) {
                localStorage.setItem('token', response.data.token);
                onLoginSuccess(response.data.user);
                onClose();
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid email or password');
        }
    };

    return (
        <div className="login-modal" style={styles.modalOverlay}>
            <div className="login-content" style={styles.modalContent}>
                <button onClick={onClose} style={styles.closeBtn}>&times;</button>
                <h2 style={styles.title}>Login</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label>Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            style={styles.input}
                        />
                    </div>
                    <div style={styles.inputGroup}>
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={styles.input}
                        />
                    </div>
                    {error && <p style={styles.error}>{error}</p>}
                    <button type="submit" style={styles.submitBtn}>Login</button>
                </form>
            </div>
        </div>
    );
};

const styles = {
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    },
    modalContent: {
        backgroundColor: '#fff',
        padding: '40px',
        borderRadius: '12px',
        position: 'relative',
        width: '400px',
        maxWidth: '90%',
    },
    closeBtn: {
        position: 'absolute',
        top: '10px',
        right: '15px',
        fontSize: '24px',
        border: 'none',
        background: 'none',
        cursor: 'pointer',
    },
    title: {
        textAlign: 'center',
        marginBottom: '24px',
        color: '#333',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    input: {
        padding: '12px',
        borderRadius: '6px',
        border: '1px solid #ddd',
        fontSize: '16px',
    },
    submitBtn: {
        padding: '12px',
        borderRadius: '6px',
        border: 'none',
        background: 'linear-gradient(90deg, #FFC27A 0%, #FFA337 100%)',
        color: '#fff',
        fontWeight: 'bold',
        cursor: 'pointer',
    },
    error: {
        color: 'red',
        fontSize: '14px',
        marginTop: '-10px',
    }
};

export default LoginForm;
