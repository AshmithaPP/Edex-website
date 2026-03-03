import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
    return (
        <div className="bg-light" style={{ backgroundColor: "#f3f4f6" }}>
            <footer className="text-white py-5 px-3 px-md-5" style={{ backgroundColor: "#21212f", fontFamily: "'Poppins', sans-serif" }}>
                <div className="container py-4">
                    <div className="row g-4 g-md-5">

                        {/* Column 1 */}
                        <div className="col-md-3">
                            <h2 className="fs-2 fst-italic fw-semibold mb-4" style={{ fontFamily: "serif" }}>
                                <span style={{ color: "#fbaf3d" }}>e</span>Dex
                            </h2>

                            <h3 className="fw-semibold mb-2 fs-6">Contact Us</h3>
                            <p className="small mb-1" style={{ color: "#d1d5db" }}>Call: +123 400 123</p>
                            <p className="small mb-2" style={{ color: "#d1d5db" }}>
                                Praesent nulla massa, hendrerit vestibulum gravida in,
                                feugiat auctor felis.
                            </p>
                            <p className="small" style={{ color: "#d1d5db" }}>
                                Email: example@email.com
                            </p>

                            <div className="d-flex gap-3 mt-4">
                                <div className="bg-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: "36px", height: "36px", color: "#60a5fa" }}><FaFacebookF /></div>
                                <div className="bg-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: "36px", height: "36px", color: "#60a5fa" }}><FaTwitter /></div>
                                <div className="bg-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: "36px", height: "36px", color: "#60a5fa" }}><FaLinkedinIn /></div>
                                <div className="bg-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: "36px", height: "36px", color: "#60a5fa" }}><FaInstagram /></div>
                            </div>
                        </div>

                        {/* Column 2 */}
                        <div className="col-md-2 offset-md-1">
                            <h3 className="fw-semibold mb-4 fs-6">Explore</h3>
                            <ul className="list-unstyled small" style={{ color: "#d1d5db" }}>
                                <li className="mb-2">Home</li>
                                <li className="mb-2">About</li>
                                <li className="mb-2">Course</li>
                                <li className="mb-2">Blog</li>
                                <li className="mb-2">Contact</li>
                            </ul>
                        </div>

                        {/* Column 3 */}
                        <div className="col-md-2">
                            <h3 className="fw-semibold mb-4 fs-6">Category</h3>
                            <ul className="list-unstyled small" style={{ color: "#d1d5db" }}>
                                <li className="mb-2">Design</li>
                                <li className="mb-2">Development</li>
                                <li className="mb-2">Marketing</li>
                                <li className="mb-2">Business</li>
                                <li className="mb-2">Lifestyle</li>
                                <li className="mb-2">Photography</li>
                                <li className="mb-2">Music</li>
                            </ul>
                        </div>

                        {/* Column 4 */}
                        <div className="col-md-4">
                            <h3 className="fw-semibold mb-4 fs-6">Subscribe</h3>
                            <p className="small mb-4" style={{ color: "#d1d5db" }}>
                                Lorem Ipsum has been them an industry printer took a galley make book.
                            </p>

                            <input
                                type="email"
                                placeholder="Email here"
                                className="form-control border-0 mb-3"
                                style={{ backgroundColor: "#fffbeb", borderRadius: "8px", padding: "10px 15px" }}
                            />

                            <button
                                className="btn rounded-pill fw-semibold border-0 text-white px-4 py-2 mt-2"
                                style={{
                                    background: "linear-gradient(to right, #FFA726, #FB8C00)",
                                    boxShadow: "0px 10px 25px rgba(251, 140, 0, 0.35)",
                                    transition: "all 0.3s ease-in-out"
                                }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.boxShadow = "0px 15px 35px rgba(251, 140, 0, 0.45)";
                                    e.currentTarget.style.transform = "scale(1.05)";
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.boxShadow = "0px 10px 25px rgba(251, 140, 0, 0.35)";
                                    e.currentTarget.style.transform = "scale(1)";
                                }}
                            >
                                Subscribe Now
                            </button>
                        </div>

                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Footer;