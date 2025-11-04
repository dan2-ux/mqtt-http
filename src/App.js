import React, { useEffect, useState } from "react";

export default function App() {
  const [temp, setTemp] = useState(null);
  const [hum, setHum] = useState(null);
  const [distance, setDistance] = useState(null);
  const [ledState, setLedState] = useState("off");
  const [loading, setLoading] = useState(true);

  const backendURL = "http://192.168.100.246:8000";

  // Fetch sensor data
  const fetchSensorData = async () => {
    try {
      const res = await fetch(`${backendURL}/http`);
      const data = await res.json();
      setTemp(data.temp);
      setHum(data.hum);
      setDistance(data.distance);
    } catch (err) {
      console.error("Failed to fetch sensor data:", err);
    }
  };

  // Fetch LED state
  const fetchLEDState = async () => {
    try {
      const res = await fetch(`${backendURL}/http/c`);
      const data = await res.json();
      setLedState(data.ledState); // will now be "on" or "off"
    } catch (err) {
      console.error("Failed to fetch LED state:", err);
    }
  };

  // Toggle LED
  const toggleLED = async () => {
    const newState = ledState === "on" ? "off" : "on";
    try {
      const res = await fetch(`${backendURL}/http/c`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ledState: newState }),
      });
      const data = await res.json();
      setLedState(data.ledState);
    } catch (err) {
      console.error("Failed to toggle LED:", err);
    }
  };

  // Load data when component mounts
  useEffect(() => {
    const loadData = async () => {
      await fetchSensorData();
      await fetchLEDState();
      setLoading(false);
    };

    loadData();

    // Refresh every 5 seconds
    const interval = setInterval(() => {
      fetchSensorData();
      fetchLEDState();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (loading)
    return (
      <div style={styles.loading}>
        <div className="spinner" style={styles.spinner}></div>
        <h2>Loading data...</h2>
      </div>
    );

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🌤 Sensor Dashboard</h1>

      <div style={styles.cardsContainer}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🌡 Temperature</h3>
          <p style={styles.cardValue}>{temp} °C</p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>💧 Humidity</h3>
          <p style={styles.cardValue}>{hum} %</p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>📏 Distance</h3>
          <p style={styles.cardValue}>{distance} cm</p>
        </div>
      </div>

      <div style={styles.ledSection}>
        <p style={styles.ledText}>
          LED is currently{" "}
          <b style={{ color: ledState === "on" ? "#4CAF50" : "#ff4d4d" }}>
            {ledState}
          </b>
        </p>
        <button
          style={{
            ...styles.button,
            background: ledState === "on"
              ? "linear-gradient(135deg, #ff4d4d, #ff1a1a)"
              : "linear-gradient(135deg, #4CAF50, #2e7d32)",
            boxShadow:
              ledState === "on"
                ? "0 4px 15px rgba(255, 77, 77, 0.4)"
                : "0 4px 15px rgba(76, 175, 80, 0.4)",
          }}
          onClick={toggleLED}
        >
          {ledState === "on" ? "Turn off" : "Turn on"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'Poppins', sans-serif",
    textAlign: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e0f7fa, #ffffff)",
    paddingTop: "50px",
  },
  title: {
    fontSize: "2.5em",
    marginBottom: "40px",
    color: "#333",
  },
  cardsContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    flexWrap: "wrap",
    marginBottom: "40px",
  },
  card: {
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 6px 20px rgba(0, 0, 0, 0.1)",
    padding: "25px 40px",
    minWidth: "180px",
    transition: "transform 0.3s, box-shadow 0.3s",
  },
  cardTitle: {
    fontSize: "1.2em",
    marginBottom: "10px",
    color: "#555",
  },
  cardValue: {
    fontSize: "1.6em",
    fontWeight: "bold",
    color: "#00796b",
  },
  ledSection: {
    marginTop: "30px",
  },
  ledText: {
    fontSize: "1.2em",
    marginBottom: "15px",
  },
  button: {
    fontSize: "16px",
    padding: "12px 30px",
    border: "none",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  loading: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    fontFamily: "'Poppins', sans-serif",
  },
  spinner: {
    border: "5px solid #f3f3f3",
    borderTop: "5px solid #00796b",
    borderRadius: "50%",
    width: "50px",
    height: "50px",
    animation: "spin 1s linear infinite",
    marginBottom: "20px",
  },
};

// Global spinner animation
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;
document.head.appendChild(styleSheet);
