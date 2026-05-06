import "./App.css";
import React, { useState } from "react"; 
import { Grid, Paper } from "@mui/material";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail2 from "./components/UserDetail/UserDetail2";
import UserList2 from "./components/UserList/UserList2";
import UserPhotos2 from "./components/UserPhotos/UserPhotos2";
import Login from "./components/Login/Login";
import LoginRegister from "./components/Login/LoginRegister";

const App = () => {
  const [loggedInUser, setLoggedInUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  return (
    <Router>
      <div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            {/* Truyền trạng thái đăng nhập vào thanh hệ thống TopBar */}
            <TopBar loggedInUser={loggedInUser} setLoggedInUser={setLoggedInUser} />
          </Grid>
          <div className="main-topbar-buffer" />

          {loggedInUser && (
            <Grid item sm={3}>
              <Paper className="main-grid-item">
                <UserList2 />
              </Paper>
            </Grid>
          )}

          <Grid item sm={loggedInUser ? 9 : 12}>
            <Paper className="main-grid-item">
              <Routes>
                {loggedInUser ? (
                  <>
                    <Route path="/users/:userId" element={<UserDetail2 />} />
                    <Route path="/photos/:userId" element={<UserPhotos2 />} />
                    <Route path="/login" element={<Navigate to={`/users/${loggedInUser._id}`} />} />
                    <Route path="*" element={<Navigate to={`/users/${loggedInUser._id}`} />} />
                  </>
                ) : (
                  <>
                    {/* Chuyển hướng ép buộc về trang đăng nhập nếu chưa xác thực hệ thống */}
                    {/* <Route path="/login" element={<Login setLoggedInUser={setLoggedInUser} />} /> */}
                    <Route path="/login" element={<LoginRegister setLoggedInUser={setLoggedInUser}/>} />
                    <Route path="*" element={<Navigate to="/login" />} />
                  </>
                )}
              </Routes>
            </Paper>
          </Grid>
        </Grid>
      </div>
    </Router>
  );
};

export default App;