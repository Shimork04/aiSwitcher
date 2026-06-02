declare const chrome: any;

import { useState } from "react";

function App() {
  const [chat, setChat] = useState("");

  const generateHandover = async () => {
    try {
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });

      console.log("Current tab:", tab);

      const response = await chrome.tabs.sendMessage(
        tab.id,
        {
          type: "GET_CHAT",
        }
      );

      console.log("Response:", response);

      setChat(response.text);
    } catch (error) {
      console.error(error);
      setChat("ERROR: " + String(error));
    }
  };

  return (
    <div style={{ padding: "10px", width: "350px" }}>
      <h2>AI Handover</h2>

      <button onClick={generateHandover}>
        Generate
      </button>

      <pre
        style={{
          whiteSpace: "pre-wrap",
          maxHeight: "300px",
          overflow: "auto",
        }}
      >
        {chat}
      </pre>
    </div>
  );
}

export default App;