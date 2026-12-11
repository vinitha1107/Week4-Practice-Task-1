import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const getMessage = async () => {
    setLoading(true);

    try {
      const response = await fetch("https://week4-practice-task-1-backend.onrender.com/api/message");
      const data = await response.json();

      setMessage(data.message);
    } catch (error) {
      setMessage("Backend connection failed!");
    }

    setLoading(false);
  };

  return (
    <div>
      <h1>Week 4 - Frontend and Backend Integration</h1>

      <button onClick={getMessage}>
        Get Backend Message
      </button>

      {loading && <p>Loading...</p>}

      <h2>{message}</h2>
    </div>
  );
}

export default App;