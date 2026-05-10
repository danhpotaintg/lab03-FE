import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login({ setLoggedInUser }) { 
  const [error, setError] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setError(""); 
      const res = await axios.post("https://rf26sk-8081.csb.app/admin/login", {
        login_name: username,
        password: password 
      });

      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("userId", user._id);
      localStorage.setItem("user", JSON.stringify(user));
      setLoggedInUser(user);
      
      navigate(`/users/${user._id}`);

    } catch (err) {
      if (err.response && err.response.data) {
        setError(err.response.data);
      } else {
        setError("Login failed!");
      }
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 300, margin: "auto" }}>
      <span>Username:</span>
      <br />
      <input
        type="text"
        value={username} 
        onChange={(e) => setUsername(e.target.value)}
        style={{ width: "100%", padding: "8px", margin: "8px 0" }}
      />
      <br />
      <input
        type="password"
        value={password} 
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: "8px", margin: "8px 0" }}
      />
      <br />
      <button onClick={handleLogin} style={{ padding: "8px 16px", cursor: "pointer" }}>
        Login
      </button>
      {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
    </div>
  );
}