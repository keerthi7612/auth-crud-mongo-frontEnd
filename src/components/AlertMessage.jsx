const AlertMessage = ({ type, message }) => {
  if (!message) return null;

  const styles = {
    base: {
      padding: "10px",
      borderRadius: "6px",
      marginBottom: "10px",
      fontSize: "14px",
    },
    error: {
      backgroundColor: "#FFBABA",
      color: "#D8000C",
    },
    success: {
      backgroundColor: "#C8FFC8",
      color: "#006400",
    },
  };

  const selectedStyle =
    type === "error"
      ? { ...styles.base, ...styles.error }
      : { ...styles.base, ...styles.success };

  return <p style={selectedStyle}>{message}</p>;
};

export default AlertMessage;
