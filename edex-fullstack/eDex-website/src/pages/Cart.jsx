import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SignupButton from '../components/SignupButton';

// Add to your index.html <head>:
// <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
// <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css" rel="stylesheet">

const Cart = ({ onBack, cartItems = [], refreshCart }) => {
    const [removingId, setRemovingId] = useState(null);

    const handleRemove = async (id) => {
        setRemovingId(id);
        const token = localStorage.getItem('token');
        try {
            await axios.delete(`http://localhost:5000/api/cart/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (refreshCart) refreshCart();
        } catch (err) {
            console.error("Error removing item:", err);
        } finally {
            setRemovingId(null);
        }
    };

    const subtotal = cartItems.reduce((acc, item) => acc + parseFloat(item.price), 0);

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=DM+Mono:wght@500&display=swap');

                :root {
                    --blue:        #5865f2;
                    --blue-dark:   #3a45b0;
                    --blue-light:  #eef0fe;
                    --orange:      #f5a623;
                    --orange-dark: #d4891a;
                    --orange-light:#fff5e0;
                    --bg:          #f4f5fb;
                    --white:       #ffffff;
                    --border:      #e4e6f0;
                    --text:        #1a1d3b;
                    --muted:       #6b7280;
                    --danger:      #ef4444;
                    --danger-bg:   #fef2f2;
                }

                * { box-sizing: border-box; }
                body {
                    font-family: 'Plus Jakarta Sans', sans-serif !important;
                    background: var(--bg) !important;
                    color: var(--text) !important;
                }

                /* ── Page wrapper ── */
                .cart-page {
                    min-height: 100vh;
                    background: var(--bg);
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    padding: 0 0 60px;
                }

                /* ── Top banner ── */
                .cart-banner {
                    background: var(--blue-dark);
                    padding: 28px 0 32px;
                    margin-bottom: 40px;
                }
                .cart-banner-inner {
                    max-width: 1180px;
                    margin: 0 auto;
                    padding: 0 24px;
                }
                .cart-back-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 7px;
                    background: rgba(255,255,255,.1);
                    border: 1px solid rgba(255,255,255,.18);
                    border-radius: 8px;
                    color: rgba(255,255,255,.8);
                    font-size: .83rem;
                    font-weight: 600;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    padding: 7px 14px;
                    cursor: pointer;
                    transition: all .17s;
                    margin-bottom: 18px;
                }
                .cart-back-btn:hover {
                    background: rgba(255,255,255,.18);
                    color: #fff;
                }
                .cart-banner-title {
                    font-size: 1.9rem;
                    font-weight: 800;
                    color: #fff;
                    margin: 0 0 4px;
                    letter-spacing: -.5px;
                }
                .cart-banner-sub {
                    font-size: .875rem;
                    color: rgba(255,255,255,.55);
                    font-weight: 500;
                }
                .cart-banner-sub span {
                    color: var(--orange);
                    font-weight: 700;
                }

                /* ── Content area ── */
                .cart-inner {
                    max-width: 1180px;
                    margin: 0 auto;
                    padding: 0 24px;
                    display: grid;
                    grid-template-columns: 1fr 360px;
                    gap: 28px;
                    align-items: start;
                }

                /* ── Item list ── */
                .cart-list { display: flex; flex-direction: column; gap: 16px; }

                .cart-item {
                    background: var(--white);
                    border: 1px solid var(--border);
                    border-radius: 16px;
                    padding: 20px;
                    display: flex;
                    gap: 20px;
                    align-items: flex-start;
                    box-shadow: 0 1px 4px rgba(0,0,0,.04);
                    transition: box-shadow .2s, transform .2s;
                }
                .cart-item:hover {
                    box-shadow: 0 6px 20px rgba(88,101,242,.1);
                    transform: translateY(-1px);
                }

                .cart-item-img-wrap {
                    width: 110px;
                    height: 76px;
                    border-radius: 10px;
                    overflow: hidden;
                    flex-shrink: 0;
                    background: var(--blue-light);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--blue);
                    font-size: 1.6rem;
                }
                .cart-item-img-wrap img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    display: block;
                }

                .cart-item-info { flex: 1; }
                .cart-item-title {
                    font-size: 1rem;
                    font-weight: 700;
                    color: var(--text);
                    margin: 0 0 5px;
                    line-height: 1.4;
                }
                .cart-item-desc {
                    font-size: .82rem;
                    color: var(--muted);
                    margin: 0 0 10px;
                    line-height: 1.5;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                .cart-item-price {
                    display: inline-flex;
                    align-items: center;
                    gap: 4px;
                    font-size: 1.05rem;
                    font-weight: 800;
                    color: var(--orange-dark);
                    font-family: 'DM Mono', monospace;
                }
                .cart-item-price-sym {
                    font-size: .8rem;
                    font-weight: 600;
                    color: var(--muted);
                    font-family: 'Plus Jakarta Sans', sans-serif;
                }

                .cart-item-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 5px;
                    background: var(--blue-light);
                    color: var(--blue);
                    font-size: .7rem;
                    font-weight: 700;
                    padding: 3px 9px;
                    border-radius: 20px;
                    margin-bottom: 8px;
                }

                .cart-remove-btn {
                    background: var(--danger-bg);
                    border: 1.5px solid #fecaca;
                    border-radius: 9px;
                    color: var(--danger);
                    width: 36px;
                    height: 36px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1rem;
                    cursor: pointer;
                    flex-shrink: 0;
                    transition: all .17s;
                }
                .cart-remove-btn:hover {
                    background: var(--danger);
                    color: #fff;
                    border-color: var(--danger);
                    transform: scale(1.08);
                }
                .cart-remove-btn:disabled {
                    opacity: .5;
                    cursor: not-allowed;
                    transform: none;
                }

                /* ── Summary card ── */
                .cart-summary {
                    background: var(--white);
                    border: 1px solid var(--border);
                    border-radius: 18px;
                    overflow: hidden;
                    box-shadow: 0 2px 8px rgba(0,0,0,.05);
                    position: sticky;
                    top: 24px;
                }
                .cart-summary-head {
                    background: var(--blue-dark);
                    padding: 20px 24px;
                }
                .cart-summary-head h2 {
                    font-size: 1.05rem;
                    font-weight: 700;
                    color: #fff;
                    margin: 0;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .cart-summary-head h2 i { color: var(--orange); }

                .cart-summary-body { padding: 22px 24px; }

                .cart-summary-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-size: .875rem;
                    color: var(--muted);
                    margin-bottom: 12px;
                    font-weight: 500;
                }
                .cart-summary-row .val {
                    color: var(--text);
                    font-weight: 600;
                }
                .cart-summary-divider {
                    border: none;
                    border-top: 1px solid var(--border);
                    margin: 16px 0;
                }
                .cart-summary-total {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-size: 1rem;
                    font-weight: 700;
                    color: var(--text);
                    margin-top: 4px;
                }
                .cart-summary-total .total-val {
                    font-size: 1.3rem;
                    font-weight: 800;
                    color: var(--orange-dark);
                    font-family: 'DM Mono', monospace;
                }

                .cart-items-chips {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    margin: 16px 0;
                }
                .cart-item-chip {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-size: .78rem;
                    color: var(--muted);
                    background: #fafbff;
                    border: 1px solid var(--border);
                    border-radius: 8px;
                    padding: 7px 10px;
                }
                .cart-item-chip span:last-child {
                    font-weight: 700;
                    color: var(--text);
                    font-family: 'DM Mono', monospace;
                    font-size: .82rem;
                }

                .cart-checkout-btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    width: 100%;
                    padding: 14px;
                    background: var(--orange);
                    color: #fff;
                    border: none;
                    border-radius: 12px;
                    font-size: .95rem;
                    font-weight: 700;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    cursor: pointer;
                    transition: all .18s;
                    margin-top: 20px;
                    box-shadow: 0 4px 14px rgba(245,166,35,.35);
                }
                .cart-checkout-btn:hover {
                    background: var(--orange-dark);
                    transform: translateY(-1px);
                    box-shadow: 0 6px 20px rgba(245,166,35,.45);
                }

                .cart-secure-note {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 5px;
                    font-size: .73rem;
                    color: var(--muted);
                    margin-top: 12px;
                    font-weight: 500;
                }
                .cart-secure-note i { color: #10b981; }

                /* ── Empty state ── */
                .cart-empty {
                    grid-column: 1 / -1;
                    text-align: center;
                    padding: 80px 24px;
                    background: var(--white);
                    border: 1px solid var(--border);
                    border-radius: 20px;
                    box-shadow: 0 1px 4px rgba(0,0,0,.04);
                }
                .cart-empty-icon {
                    width: 80px; height: 80px;
                    border-radius: 50%;
                    background: var(--blue-light);
                    display: flex; align-items: center; justify-content: center;
                    font-size: 2rem;
                    color: var(--blue);
                    margin: 0 auto 20px;
                }
                .cart-empty h3 {
                    font-size: 1.3rem;
                    font-weight: 700;
                    color: var(--text);
                    margin-bottom: 8px;
                }
                .cart-empty p {
                    font-size: .875rem;
                    color: var(--muted);
                    margin-bottom: 28px;
                }
                .cart-empty-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 7px;
                    background: var(--orange);
                    color: #fff;
                    border: none;
                    border-radius: 10px;
                    padding: 12px 28px;
                    font-size: .9rem;
                    font-weight: 700;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    cursor: pointer;
                    transition: all .18s;
                    box-shadow: 0 4px 14px rgba(245,166,35,.3);
                }
                .cart-empty-btn:hover {
                    background: var(--orange-dark);
                    transform: translateY(-1px);
                }

                @media (max-width: 860px) {
                    .cart-inner {
                        grid-template-columns: 1fr;
                    }
                    .cart-summary { position: static; }
                    .cart-banner-title { font-size: 1.5rem; }
                }
            `}</style>

            <div className="cart-page">

                {/* Top banner */}
                <div className="cart-banner">
                    <div className="cart-banner-inner">
                        <button className="cart-back-btn" onClick={onBack}>
                            <i className="bi bi-arrow-left" />Back to Courses
                        </button>
                        <h1 className="cart-banner-title">Your Shopping Cart</h1>
                        <p className="cart-banner-sub">
                            {cartItems.length === 0
                                ? 'No items yet — browse courses to get started.'
                                : <><span>{cartItems.length} course{cartItems.length > 1 ? 's' : ''}</span> ready for checkout</>
                            }
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="cart-inner">

                    {cartItems.length === 0 ? (
                        <div className="cart-empty">
                            <div className="cart-empty-icon">
                                <i className="bi bi-cart-x" />
                            </div>
                            <h3>Your cart is empty</h3>
                            <p>Looks like you haven't added any courses yet.<br />Explore our library and start learning today.</p>
                            <button className="cart-empty-btn" onClick={onBack}>
                                <i className="bi bi-book-fill" />Browse Courses
                            </button>
                        </div>
                    ) : (
                        <>
                            {/* Item list */}
                            <div className="cart-list">
                                {cartItems.map(item => (
                                    <div className="cart-item" key={item.id}>
                                        <div className="cart-item-img-wrap">
                                            {item.image
                                                ? <img src={item.image} alt={item.title} />
                                                : <i className="bi bi-book" />
                                            }
                                        </div>
                                        <div className="cart-item-info">
                                            <div className="cart-item-badge">
                                                <i className="bi bi-mortarboard-fill" />Course
                                            </div>
                                            <h3 className="cart-item-title">{item.title}</h3>
                                            <p className="cart-item-desc">{item.description}</p>
                                            <div className="cart-item-price">
                                                <span className="cart-item-price-sym">$</span>
                                                {parseFloat(item.price).toFixed(2)}
                                            </div>
                                        </div>
                                        <button
                                            className="cart-remove-btn"
                                            onClick={() => handleRemove(item.id)}
                                            disabled={removingId === item.id}
                                            title="Remove from cart"
                                        >
                                            {removingId === item.id
                                                ? <span className="spinner-border spinner-border-sm" style={{ width: 14, height: 14 }} />
                                                : <i className="bi bi-trash3-fill" />
                                            }
                                        </button>
                                    </div>
                                ))}
                            </div>

                            {/* Summary */}
                            <div className="cart-summary">
                                <div className="cart-summary-head">
                                    <h2><i className="bi bi-receipt" />Order Summary</h2>
                                </div>
                                <div className="cart-summary-body">

                                    {/* Per-item breakdown */}
                                    <div className="cart-items-chips">
                                        {cartItems.map(item => (
                                            <div className="cart-item-chip" key={item.id}>
                                                <span style={{
                                                    maxWidth: 170,
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    whiteSpace: 'nowrap'
                                                }}>{item.title}</span>
                                                <span>${parseFloat(item.price).toFixed(2)}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <hr className="cart-summary-divider" />

                                    <div className="cart-summary-row">
                                        <span>Subtotal ({cartItems.length} item{cartItems.length > 1 ? 's' : ''})</span>
                                        <span className="val">${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="cart-summary-row">
                                        <span>Taxes</span>
                                        <span className="val" style={{ color: '#10b981' }}>Free</span>
                                    </div>
                                    <div className="cart-summary-row">
                                        <span>Discount</span>
                                        <span className="val" style={{ color: '#10b981' }}>—</span>
                                    </div>

                                    <hr className="cart-summary-divider" />

                                    <div className="cart-summary-total">
                                        <span>Total</span>
                                        <span className="total-val">${subtotal.toFixed(2)}</span>
                                    </div>

                                    <button className="cart-checkout-btn">
                                        <i className="bi bi-lightning-charge-fill" />
                                        Proceed to Checkout
                                    </button>

                                    <div className="cart-secure-note">
                                        <i className="bi bi-shield-fill-check" />
                                        Secure &amp; encrypted checkout
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
};

export default Cart;