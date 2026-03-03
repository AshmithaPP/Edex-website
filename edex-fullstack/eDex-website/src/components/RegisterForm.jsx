import React, { useState } from 'react';
import axios from 'axios';

const RegisterForm = ({ onClose, onRegisterSuccess }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5000/api/auth/register', {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });

            if (response.data.success) {
                alert('Registration successful! Please login.');
                onRegisterSuccess();
                onClose();
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-modal" style={styles.modalOverlay}>
            <div className="register-content" style={styles.modalContent}>
                <button onClick={onClose} style={styles.closeBtn}>&times;</button>
                <h2 style={styles.title}>Create Account</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="John Doe"
                            style={styles.input}
                        />
                    </div>
                    <div style={styles.inputGroup}>
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="example@mail.com"
                            style={styles.input}
                        />
                    </div>
                    <div style={styles.inputGroup}>
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            placeholder="••••••••"
                            style={styles.input}
                        />
                    </div>
                    <div style={styles.inputGroup}>
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            placeholder="••••••••"
                            style={styles.input}
                        />
                    </div>
                    {error && <p style={styles.error}>{error}</p>}
                    <button type="submit" style={styles.submitBtn} disabled={loading}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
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
        backgroundColor: 'rgba(0,0,0,0.6)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        backdropFilter: 'blur(4px)',
    },
    modalContent: {
        backgroundColor: '#fff',
        padding: '40px',
        borderRadius: '16px',
        position: 'relative',
        width: '440px',
        maxWidth: '90%',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    },
    closeBtn: {
        position: 'absolute',
        top: '15px',
        right: '20px',
        fontSize: '28px',
        border: 'none',
        background: 'none',
        cursor: 'pointer',
        color: '#666',
        lineHeight: 1,
    },
    title: {
        textAlign: 'center',
        marginBottom: '32px',
        color: '#111827',
        fontSize: '24px',
        fontWeight: '700',
        fontFamily: "'Public Sans', sans-serif",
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
        padding: '12px 16px',
        borderRadius: '8px',
        border: '1px solid #e5e7eb',
        fontSize: '16px',
        outline: 'none',
        transition: 'border-color 0.2s',
        fontFamily: "'Public Sans', sans-serif",
    },
    submitBtn: {
        marginTop: '10px',
        padding: '14px',
        borderRadius: '8px',
        border: 'none',
        background: 'linear-gradient(90deg, #FFC27A 0%, #FFA337 100%)',
        color: '#fff',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'opacity 0.2s',
        fontFamily: "'Public Sans', sans-serif",
    },
    error: {
        color: '#ef4444',
        fontSize: '14px',
        marginTop: '-10px',
        textAlign: 'center',
    }
};

export default RegisterForm;
