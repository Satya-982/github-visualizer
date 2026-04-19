import { useState } from "react";
import axios from "axios";

function App() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchUser = async () => {
    if (!username) return;

    setLoading(true);
    try {
      const res = await axios.get(
        `https://api.github.com/users/${username}`
      );
      setUserData(res.data);
    } catch (err) {
      alert("User not found");
      setUserData(null);
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial",
        backgroundColor: "#f4f6f8",
        minHeight: "100vh",
        paddingTop: "40px",
      }}
    >
      <h1 style={{ color: "#333" }}>GitHub Profile Visualizer</h1>

      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            marginRight: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={fetchUser}
          style={{
            padding: "10px 15px",
            cursor: "pointer",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
          }}
        >
          Search
        </button>
      </div>

      {loading && <p style={{ marginTop: "20px" }}>Loading...</p>}

      {userData && (
        <div
          style={{
            marginTop: "30px",
            border: "1px solid #ddd",
            display: "inline-block",
            padding: "20px",
            borderRadius: "10px",
            backgroundColor: "#fff",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            width: "300px",
          }}
        >
          <img
            src={userData.avatar_url}
            alt="profile"
            style={{ width: "120px", borderRadius: "50%" }}
          />
          <h2 style={{ marginTop: "10px" }}>{userData.name}</h2>
          <p>{userData.bio}</p>

          <div style={{ marginTop: "10px" }}>
            <p><strong>Followers:</strong> {userData.followers}</p>
            <p><strong>Repos:</strong> {userData.public_repos}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;