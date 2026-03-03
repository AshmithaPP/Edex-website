const styles = {
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    padding: "12px 24px",
    width: "168px",
    height: "48px",
    borderRadius: "100px",
    border: "none",
    background: "linear-gradient(90deg, #FFC173 0%, #FF971D 100%)",
    color: "#fff",
    fontFamily: "'Public Sans', sans-serif",
    fontWeight: 600,
    fontSize: "16px",
    lineHeight: "24px",
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all 0.3s ease",
  },
  text: {
    fontFamily: "'Public Sans', sans-serif",
    fontWeight: 400,
    fontSize: "16px",
    lineHeight: "24px",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    color: "#fff",
    letterSpacing: "0%",
  },
};

export default function SignupButton({
  children = "Sign up for Free",
  onClick,
  style = {},
  className = "",
  type = "button",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={className}
      style={{ ...styles.button, ...style }}
    >
      <span style={styles.text}>{children}</span>
    </button>
  );
}