import React, { useState } from "react";
import Login from "./Login";
import Register from "./Register";

export default function LoginRegister({ setLoggedInUser }) {
  const [isLoginTab, setIsLoginTab] = useState(true);

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginBottom: "20px" }}>
        <button 
          onClick={() => setIsLoginTab(true)} 
          style={{ padding: "10px 20px", cursor: "pointer", fontWeight: isLoginTab ? "bold" : "normal", borderBottom: isLoginTab ? "3px solid #1976d2" : "none", background: "none", borderTop: "none", borderLeft: "none", borderRight: "none" }}
        >
          Đăng Nhập
        </button>
        <button 
          onClick={() => setIsLoginTab(false)} 
          style={{ padding: "10px 20px", cursor: "pointer", fontWeight: !isLoginTab ? "bold" : "normal", borderBottom: !isLoginTab ? "3px solid #2e7d32" : "none", background: "none", borderTop: "none", borderLeft: "none", borderRight: "none" }}
        >
          Đăng Ký Tài Khoản
        </button>
      </div>

      <div>
        {isLoginTab ? (
          <Login setLoggedInUser={setLoggedInUser} />
        ) : (
          <Register />
        )}
      </div>
    </div>
  );
}