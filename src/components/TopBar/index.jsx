import React, { useRef } from "react";
import { AppBar, Toolbar, Typography, Grid, Button } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./styles.css";

function TopBar({ loggedInUser, setLoggedInUser }) {
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post("https://rf26sk-8081.csb.app/admin/logout");
    } catch (err) {
      console.error("Xảy ra lỗi khi gọi logout hệ thống:", err);
    } finally {
      localStorage.removeItem("token"); 
      localStorage.removeItem("userId");
      localStorage.removeItem("user"); 
      setLoggedInUser(null);            
      navigate("/login");
    }
  };

  // Hàm xử lý Tải ảnh thật lên hệ thống
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("photo", file); 

    try {
      const token = localStorage.getItem("token"); 
      
      await axios.post("https://rf26sk-8081.csb.app/photos/new", formData, {
        headers: {
          "Content-Type": "multipart/form-data", 
          Authorization: `Bearer ${token}` 
        }
      });

      alert("Tải ảnh lên thành công!");
      
      if (fileInputRef.current) {
        fileInputRef.current.value = ""; 
      }

      window.location.reload(); 

    } catch (err) {
      console.error("Lỗi khi upload ảnh:", err);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      alert(err.response?.data || "Tải ảnh lên thất bại. Vui lòng thử lại!");
    }
  };

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar>
        <Grid container justifyContent="space-between" alignItems="center">
          <Grid item>
            <Typography variant="h5" color="inherit">
              Đinh Hoàng Danh
            </Typography>
          </Grid>

          <Grid item style={{ textAlign: "center" }}>
            <Typography variant="h6" color="inherit">
              {loggedInUser ? `Hi ${loggedInUser.first_name}` : "Please Login"}
            </Typography>  
          </Grid>

          <Grid item style={{ display: "flex", gap: "10px" }}>
            {loggedInUser && (
              <>

                <input 
                  type="file" 
                  accept="image/*" 
                  ref={fileInputRef} 
                  style={{ display: "none" }} 
                  onChange={handleFileChange}
                />
                <Button 
                  variant="contained" 
                  color="success" 
                  onClick={() => fileInputRef.current.click()} 
                >
                  Add Photo
                </Button>

                <Button 
                  variant="contained" 
                  color="error" 
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            )}
          </Grid>
        </Grid>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;