import { useState } from "react";

function App() {
  const [clientId, setClientId] = useState("");
  const [result, setResult] = useState("");

  function handleChange(event) {
    setClientId(event.target.value);
  }

  async function handleClick() {
    console.log("Calling backend at http://localhost:8080/api/test");
    console.log("ClientId =", clientId);

    try {
      const response = await fetch("http://localhost:8080/api/test", {
        method: "GET",
        headers: {
          "X-CLIENT-ID": clientId,
        },
      });

      const text = await response.text();
      setResult(text);
    } catch (error) {
      console.error("Fetch failed:", error);
      setResult("Error connecting to backend");
    }
  }

  function getResultColor() {
    if (result === "OK") return "green";
    if (result.includes("LIMIT")) return "red";
    return "black";
  }

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Rate Limiter Dashboard</h1>

      <label>Client ID:</label>
      <br />

      <input
        type="text"
        value={clientId}
        onChange={handleChange}
        placeholder="user1"
      />

      <br />
      <br />

      <button onClick={handleClick}>Send Request</button>

      <br />
      <br />

      <div style={{ color: getResultColor(), fontWeight: "bold" }}>
        {result}
      </div>
    </div>
  );
}

export default App;
