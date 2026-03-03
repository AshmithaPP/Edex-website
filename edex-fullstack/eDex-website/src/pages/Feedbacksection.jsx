import React from "react";
import ashpng from "/ashpng.png";
import SignupButton from "../components/SignupButton";

const Feedbacksection = () => {
    return (
        <section
            className="container-fluid"
            style={{
                backgroundColor: "#ffffff",
                padding: "80px 0",
                fontFamily: "'Public Sans', sans-serif",
            }}
        >
            <div className="mx-auto" style={{ maxWidth: "1320px" }}>
                <div className="row align-items-center g-5">
                    {/* LEFT IMAGE */}
                    <div className="col-lg-6 d-flex justify-content-center">
                        <img
                            src={ashpng}
                            alt="Learning illustration"
                            style={{
                                maxWidth: "612px",
                                width: "100%",
                                height: "auto",
                                objectFit: "contain",
                            }}
                        />
                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="col-lg-6">
                        <h1
                            className="fw-semibold"
                            style={{
                                maxWidth: "648px",
                                width: "100%",
                                fontSize: "40px",
                                fontWeight: "600",
                                color: "#21212F",
                                lineHeight: "48px",
                                letterSpacing: "0%",
                                marginBottom: "20px",
                            }}
                        >
                            Join{" "}
                            <span style={{ color: "#4B66FC" }}>
                                World's largest
                            </span>{" "}
                            learning
                            <br /> platform today
                        </h1>

                        <p
                            style={{
                                maxWidth: "534px",
                                width: "100%",
                                fontSize: "24px",
                                fontWeight: "400",
                                color: "#52565C",
                                lineHeight: "32px",
                                letterSpacing: "0%",
                                marginBottom: "24px",
                            }}
                        >
                            Start learning by registering for free
                        </p>

                        <p
                            style={{
                                maxWidth: "648px",
                                width: "100%",
                                fontSize: "16px",
                                fontWeight: "400",
                                color: "#6D737A",
                                lineHeight: "24px",
                                letterSpacing: "0%",
                                marginBottom: "32px",
                            }}
                        >
                            Ut pharetra ipsum nec leo blandit, sit amet tincidunt eros
                            pharetra. Nam sed imperdiet turpis. In hac habitasse platea
                            dictumst. Praesent nulla massa, hendrerit vestibulum gravida in,
                            feugiat auctor felis.
                        </p>

                        <div className="mt-4">
                            <SignupButton>Sign up for Free</SignupButton>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Feedbacksection;