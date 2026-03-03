import React from "react";

const StatsSection = () => {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 576);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const stats = [
    {
      number: "300",
      label: "Instructor",
      icon: "bi-mortarboard",
      gradient: "linear-gradient(180deg, #2AF9B1 0%, #20B486 100%)",
    },
    {
      number: "20,000+",
      label: "Student",
      icon: "bi-people",
      gradient: "linear-gradient(180deg, #8E77FF 0%, #6A5AE0 100%)",
    },
    {
      number: "10,000+",
      label: "Video",
      icon: "bi-camera-video",
      gradient: "linear-gradient(180deg, #FF7A8A 0%, #F04452 100%)",
    },
    {
      number: "1,00,000+",
      label: "User's",
      icon: "bi-people",
      gradient: "linear-gradient(180deg, #7ED6F8 0%, #3BB2E6 100%)",
    },
  ];

  return (
    <div style={styles.wrapper}>
      <div className="container">
        <div className="row justify-content-between">
          {stats.map((item, index) => (
            <div
              key={index}
              className="col-lg-3 col-md-6 col-12 d-flex justify-content-center mb-4"
            >
              <div style={{
                ...styles.cardWrapper,
                gap: isMobile ? '12px' : '24px'
              }}>

                {/* Gradient Circle */}
                <div
                  style={{
                    ...styles.circle,
                    background: item.gradient,
                  }}
                >
                  <i
                    className={`bi ${item.icon}`}
                    style={styles.icon}
                  ></i>
                </div>

                {/* Text */}
                <div style={styles.textWrapper}>
                  <div style={styles.number}>{item.number}</div>
                  <div style={styles.label}>{item.label}</div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    backgroundColor: "#F1F2F8",
    padding: "60px 0",
    fontFamily: "'Public Sans', sans-serif",
  },

  cardWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
  },

  circle: {
    width: "84px",
    height: "84px",
    borderRadius: "1000px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  icon: {
    fontSize: "44px",
    color: "#FFFFFF",   // White outline icon
  },

  textWrapper: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
  },

  number: {
    fontSize: "28px", // Slightly smaller base, will be adjusted if needed
    fontWeight: 600,
    lineHeight: "36px",
    letterSpacing: "0.75%",
    color: "#1B1D1F",
  },

  label: {
    fontSize: "20px",
    fontWeight: 400,
    lineHeight: "28px",
    color: "#52565C",
  },
};

export default StatsSection;