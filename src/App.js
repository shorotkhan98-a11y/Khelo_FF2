import React, { useState } from "react";

function App() {
  const [language, setLanguage] = useState("en");
  const [thumbnail, setThumbnail] = useState("https://via.placeholder.com/300");
  const [isModerator, setIsModerator] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>
        {language === "en" ? "Welcome to Khelo FF!" : "খেলো FF তে স্বাগতম!"}
      </h1>

      <img src={thumbnail} alt="Tournament Thumbnail" width="300" />

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setLanguage(language === "en" ? "bn" : "en")}>
          Change Language
        </button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setIsModerator(!isModerator)}>
          {isModerator ? "Logout Moderator" : "Login Moderator"}
        </button>
      </div>

      {isModerator && (
        <div
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginTop: "20px",
            display: "inline-block"
          }}
        >
          <h2>Moderator Panel</h2>
          <input
            type="text"
            placeholder="Paste Thumbnail URL"
            onChange={(e) => setThumbnail(e.target.value)}
          />
        </div>
      )}
    </div>
  );
}

export default App;
