import { useState, useEffect } from "react";
import axios from "axios";
import heroImg from "/landingpageimg.png";
import SignupButton from "../components/SignupButton";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";
import AdminDashboard from "./AdminDashboard";
import Cart from "./Cart";

/* ─────────────────────────────────────────
   Inline styles that Bootstrap can't cover
───────────────────────────────────────── */
const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#5865f2",
    background: "linear-gradient(135deg, #6371ff 0%, #4451e2 100%)",
    fontFamily: "'Public Sans', sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  lightBeam: {
    position: "absolute",
    top: "-50%",
    left: "-10%",
    width: "150%",
    height: "150%",
    background: "linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.08) 45%, rgba(255,255,255,0.08) 50%, transparent 55%)",
    pointerEvents: "none",
    zIndex: 0,
  },

  /* ── Navbar exact replica from image ── */
  navbar: {
    backgroundColor: "transparent",
    padding: "30px 20px",
    maxWidth: "1400px",
    margin: "0 auto",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
    zIndex: 10,
  },
  logoLink: {
    display: "flex",
    alignItems: "center",
    textDecoration: "none",
  },
  logoImg: {
    width: "106px",
    height: "40px",
    objectFit: "contain",
    display: "block",
  },
  navLinksContainer: {
    display: "flex",
    alignItems: "center",
    gap: "32px",
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
  },
  navLink: {
    fontFamily: "'Public Sans', sans-serif",
    fontWeight: 500,
    fontSize: "16px",
    color: "#ffffff",
    textDecoration: "none",
  },
  navLinkActive: {
    color: "#FFB347",
    fontWeight: 600,
  },
  rightSection: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
  },
  loginBtn: {
    background: "transparent",
    border: "none",
    color: "#fff",
    fontFamily: "'Public Sans', sans-serif",
    fontSize: "16px",
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    gap: "7px",
    cursor: "pointer",
    padding: 0,
    whiteSpace: "nowrap",
  },
  signupBtn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    padding: "12px 24px",
    height: "48px",
    borderRadius: "100px",
    border: "none",
    background: "linear-gradient(90deg, #FFC27A 0%, #FFA337 100%)",
    color: "#fff",
    fontFamily: "'Public Sans', sans-serif",
    fontWeight: 600,
    fontSize: "16px",
    lineHeight: "24px",
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all 0.3s ease",
  },
  cartBadge: {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    background: '#FFA337',
    color: '#fff',
    borderRadius: '50%',
    width: '20px',
    height: '20px',
    fontSize: '12px',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px solid #5865f2',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
  },

  /* Hero section - UNCHANGED */
  heroSection: {
    flex: 1,
    paddingTop: "20px",
    zIndex: 1,
    display: "flex",
    alignItems: "center",
  },
  heroContainer: {
    maxWidth: "1400px",
    margin: "0 auto",
    width: "100%",
    padding: "0 20px",
  },
  tag: {
    fontFamily: "'Public Sans', sans-serif",
    fontWeight: 600,
    fontSize: "18px",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#FFC27A",
    marginBottom: "20px",
    textAlign: "left",
  },
  headline: {
    fontFamily: "'Public Sans', sans-serif",
    fontWeight: 700,
    fontSize: "56px",
    lineHeight: "1.2",
    color: "#ffffff",
    marginBottom: "24px",
    maxWidth: "650px",
  },
  hl: {
    position: "relative",
    display: "inline-block",
    zIndex: 1,
  },
  hlUnderline: {
    position: "absolute",
    bottom: "-8px",
    left: 0,
    width: "100%",
    height: "20px",
    backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 8 C 30 2, 70 2, 100 18' stroke='%23FFC27A' stroke-width='4' stroke-linecap='round' fill='none'/%3E%3C/svg%3E\")",
    backgroundSize: "100% 100%",
    backgroundRepeat: "no-repeat",
    zIndex: -1,
  },
  sub: {
    maxWidth: "636px",
    width: "100%",
    fontFamily: "'Public Sans', sans-serif",
    fontWeight: 400,
    fontSize: "20px",
    lineHeight: "28px",
    letterSpacing: "0%",
    color: "#CFD3D6",
    marginBottom: "40px",
  },
  searchWrap: {
    display: "flex",
    alignItems: "center",
    background: "#fff",
    borderRadius: "100px",
    padding: "6px 6px 6px 30px",
    maxWidth: "540px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
  },
  searchInput: {
    flex: 1,
    border: "none",
    outline: "none",
    fontFamily: "'Public Sans', sans-serif",
    fontSize: "18px",
    color: "#667085",
    background: "transparent",
  },
  searchBtn: {
    flexShrink: 0,
    background: "linear-gradient(90deg, #FFC27A 0%, #FFA337 100%)",
    border: "none",
    borderRadius: "100px",
    width: "56px",
    height: "56px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "transform 0.2s ease",
  },
  heroImgWrapper: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    height: "100%",
    paddingBottom: 0,
  },
  heroImg: {
    width: "100%",
    maxWidth: "580px",
    objectFit: "contain",
    objectPosition: "bottom",
    display: "block",
    userSelect: "none",
    pointerEvents: "none",
  },
  mobileMenu: {
    background: "rgba(44,52,200,0.97)",
    padding: "8px 20px 18px",
  },
  mobileLink: {
    display: "block",
    color: "#fff",
    textDecoration: "none",
    fontFamily: "'Public Sans', sans-serif",
    fontSize: "1rem",
    fontWeight: 500,
    padding: "12px 0",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
  },
};

const NAV_LINKS = ["Home", "About", "Course", "Blog", "Contact"];

export default function EDexLanding({ user, onLogin, onLogout, view, setView, courses, refreshCourses, cartItems = [], refreshCart }) {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  if (view === "admin") return <AdminDashboard onBack={() => setView("home")} refreshCourses={refreshCourses} courses={courses} />;
  if (view === "cart") return <Cart userId={user?.id} onBack={() => setView("home")} cartItems={cartItems} refreshCart={refreshCart} />;

  return (
    <>
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;600;700&display=swap"
        rel="stylesheet"
      />

      <div style={styles.page} className="d-flex flex-column">
        {/* Light Beam Effect */}
        <div style={styles.lightBeam} />

        {/* ══════════ UPDATED NAVBAR - EXACT REPLICA ══════════ */}
        <nav style={styles.navbar}>
          {/* Logo - Left */}
          <a href="#" style={styles.logoLink}>
            <img src="/eDex.png" alt="eDex Logo" style={styles.logoImg} />
          </a>

          {/* Center nav links */}
          <div style={styles.navLinksContainer} className="d-none d-md-flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  ...styles.navLink,
                  ...(link === "Home" ? styles.navLinkActive : {}),
                }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Right section - Login and Sign up */}
          <div style={styles.rightSection} className="d-none d-md-flex">
            {!user ? (
              <>
                <button style={styles.loginBtn} onClick={() => setShowLogin(true)}>
                  {/* Lock icon */}
                  <svg width="13" height="16" viewBox="0 0 14 17" fill="none">
                    <rect
                      x="1"
                      y="7"
                      width="12"
                      height="9"
                      rx="2"
                      stroke="white"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M3.5 7V5a3.5 3.5 0 017 0v2"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  Login
                </button>
                <SignupButton onClick={() => setShowRegister(true)} />
              </>
            ) : (
              <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px" }}>Hi, {user.name}</span>

                {/* Cart Icon */}
                <button
                  style={{ ...styles.loginBtn, position: 'relative', padding: '8px' }}
                  onClick={() => setView("cart")}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M3 6H21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {cartItems?.length > 0 && (
                    <span style={styles.cartBadge}>{cartItems.length}</span>
                  )}
                </button>

                {user.role === "admin" && (
                  <button style={styles.loginBtn} onClick={() => setView("admin")}>
                    <i className="bi bi-speedometer2"></i> Dashboard
                  </button>
                )}

                <button style={{ ...styles.loginBtn, color: "#FFC27A" }} onClick={onLogout}>
                  <i className="bi bi-box-arrow-right"></i> Logout
                </button>
              </div>
            )}
          </div>

          {/* Hamburger - mobile only */}
          <button
            className="d-md-none border-0 bg-transparent p-0"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <div
              style={{
                width: 24,
                height: 2,
                background: "#fff",
                borderRadius: 2,
                marginBottom: 5,
                transition: "all 0.3s",
                transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
              }}
            />
            <div
              style={{
                width: 24,
                height: 2,
                background: "#fff",
                borderRadius: 2,
                marginBottom: 5,
                transition: "all 0.3s",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <div
              style={{
                width: 24,
                height: 2,
                background: "#fff",
                borderRadius: 2,
                transition: "all 0.3s",
                transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
              }}
            />
          </button>
        </nav>

        {/* Mobile menu dropdown - UNCHANGED */}
        {menuOpen && (
          <div style={styles.mobileMenu} className="d-md-none">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  ...styles.mobileLink,
                  ...(link === "Home" ? { color: "#f7a127" } : {}),
                }}
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            ))}
            <button style={{ ...styles.signupBtn, marginTop: 14 }}>
              Sign up for Free
            </button>
          </div>
        )}

        {/* ══════════ HERO */}
        <section className="flex-grow-1" style={styles.heroSection}>
          <div style={styles.heroContainer}>
            <div className="row g-0 align-items-center">

              {/* LEFT — Text content */}
              <div
                className="col-12 col-lg-5 d-flex flex-column"
                style={{ paddingBottom: "20px" }}
              >
                {/* Tag */}
                <div style={styles.tag}>START TO SUCCESS</div>

                {/* Headline */}
                <h1 style={styles.headline}>
                  Access To{" "}
                  <span style={styles.hl}>
                    5000+
                    <span style={styles.hlUnderline} />
                  </span>{" "}
                  Courses
                  <br />
                  from{" "}
                  <span style={styles.hl}>
                    300
                    <span style={styles.hlUnderline} />
                  </span>{" "}
                  Instructors
                  <br />
                  &amp; Institutions
                </h1>

                {/* Subtitle */}
                <p style={styles.sub}>
                  Various versions have evolved over the years, sometimes by accident.
                </p>

                {/* Search bar */}
                <div style={styles.searchWrap}>
                  <input
                    type="text"
                    placeholder="What do want to learn?"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={styles.searchInput}
                  />
                  <button style={styles.searchBtn} aria-label="Search">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        cx="11"
                        cy="11"
                        r="7"
                        stroke="#fff"
                        strokeWidth="2.5"
                      />
                      <line
                        x1="16.5"
                        y1="16.5"
                        x2="22"
                        y2="22"
                        stroke="#fff"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* RIGHT — Hero illustration */}
              <div
                className="col-12 col-lg-7 d-none d-lg-flex align-items-end justify-content-end"
                style={{ paddingBottom: 0, paddingRight: 0 }}
              >
                <img
                  src={heroImg}
                  alt="Student studying online"
                  style={{
                    maxWidth: "738px",
                    width: "100%",
                    height: "auto",
                    objectFit: "contain",
                    alignSelf: "flex-end",
                    marginTop: "-200px"
                  }}
                />
              </div>

            </div>
          </div>
        </section>
        {showLogin && (
          <LoginForm
            onLoginSuccess={onLogin}
            onClose={() => setShowLogin(false)}
          />
        )}
        {showRegister && (
          <RegisterForm
            onClose={() => setShowRegister(false)}
            onRegisterSuccess={() => setShowLogin(true)}
          />
        )}
      </div>
    </>
  );
}