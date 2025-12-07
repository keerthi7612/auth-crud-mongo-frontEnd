export const homeStyles = {
  containerStyle: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },

  contentStyle: {
    textAlign: "center",
    color: "white",
    maxWidth: "600px",
    animation: "slideUp 0.8s ease-out",
  },

  headingStyle: {
    fontSize: "3.5rem",
    fontWeight: "bold",
    marginBottom: "20px",
    textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
    animation: "fadeInScale 0.8s ease-out",
  },

  subtitleStyle: {
    fontSize: "1.3rem",
    marginBottom: "30px",
    opacity: 0.95,
    animation: "fadeIn 1s ease-out 0.2s both",
  },

  welcomeStyle: {
    fontSize: "1.1rem",
    marginBottom: "40px",
    padding: "20px",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: "10px",
    backdropFilter: "blur(10px)",
    animation: "fadeIn 1s ease-out 0.4s both",
  },

  buttonContainerStyle: {
    display: "flex",
    gap: "15px",
    justifyContent: "center",
    flexWrap: "wrap",
    animation: "fadeIn 1s ease-out 0.6s both",
  },

  primaryButtonStyle: {
    padding: "14px 35px",
    fontSize: "1rem",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#ff6b6b",
    color: "white",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
    transform: "translateY(0)",
  },

  secondaryButtonStyle: {
    padding: "14px 35px",
    fontSize: "1rem",
    fontWeight: "600",
    border: "2px solid white",
    borderRadius: "8px",
    backgroundColor: "transparent",
    color: "white",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
    transform: "translateY(0)",
  },

  featureContainerStyle: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "20px",
    marginTop: "60px",
    animation: "fadeIn 1s ease-out 0.8s both",
  },

  featureCardStyle: {
    padding: "20px",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: "10px",
    backdropFilter: "blur(10px)",
    transition: "all 0.3s ease",
    cursor: "pointer",
    border: "1px solid rgba(255,255,255,0.2)",
  },

  featureIconStyle: {
    fontSize: "2.5rem",
    marginBottom: "10px",
  },

  featureTextStyle: {
    fontSize: "0.95rem",
    fontWeight: "600",
  },

  descriptionStyle: {
    fontSize: "1.1rem",
    marginBottom: "40px",
    opacity: 0.9,
  },

  animationKeyframes: `
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(40px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    @keyframes fadeInScale {
      from {
        opacity: 0;
        transform: scale(0.9);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
  `,
};
