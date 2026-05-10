import { Typography, CardMedia, CardContent, Card, Divider } from "@mui/material";
import "./styles.css";
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import fetchModel from "../../lib/fetchModelData";

export default function UserPhotos2() {
  const { userId } = useParams();
  const [userPhotoData, setUserPhotoData] = useState([]);
  const [userData, setUserData] = useState(null);
  const [commentInputs, setCommentInputs] = useState({});
  useEffect(() => {
    fetchModel(`/user/${userId}`).then((data) => setUserData(data));
    fetchModel(`/photosOfUser/${userId}`).then((data) => setUserPhotoData(data));
  }, [userId]);

  const handleInputChange = (photoId, text) => {
    setCommentInputs((prev) => ({
      ...prev,
      [photoId]: text,
    }));
  };

  const handleSubmit = async (photoId) => {
    const text = commentInputs[photoId];
    if (!text || text.trim() === "") return;

    try {
      const token = localStorage.getItem("token"); 
      const res = await axios.post(
        `http://localhost:8081/commentsOfPhoto/${photoId}`,
        { comment: text }, 
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Cập nhật ngay lập tức lên giao diện
      setUserPhotoData((prevPhotos) =>
        prevPhotos.map((p) => (p._id === photoId ? res.data : p))
      );

      setCommentInputs((prev) => ({
        ...prev,
        [photoId]: "",
      }));

    } catch (err) {
      console.error("Lỗi đăng bình luận:", err);
      alert(err.response?.data || "Không thể đăng bình luận");
    }
  };

  if (!userPhotoData) {
    return <Typography variant="h6">Người dùng này chưa có ảnh nào.</Typography>;
  }

  if (userPhotoData.length === 0) {
    return <Typography variant="h6">Đang tải hình ảnh.</Typography>;
  }

  return (
    <div>
      <h1>Kho ảnh của {userData?.first_name} {userData?.last_name}</h1>

      {userPhotoData.map((photo) => (
        <Card key={photo._id} style={{ marginBottom: "20px" }}>
          <CardMedia
            component="img"
            image={`http://localhost:8081/images/${photo.file_name}`} 
            alt={photo.file_name}
          />

          <CardContent>
            <Typography variant="caption" display="block" gutterBottom>
              <b>Ngày đăng:</b> {new Date(photo.date_time).toLocaleString("vi-VN")}
            </Typography>

            <Typography variant="h6" style={{ marginTop: "10px" }}>
              Bình luận:
            </Typography>
            
            {photo.comments && photo.comments.length > 0 ? (
              photo.comments.map((c) => (
                <div key={c._id} style={{ marginBottom: "10px", paddingLeft: "10px" }}>
                  <Typography
                    variant="subtitle2"
                    color="primary"
                    component={Link}
                    to={`/users/${c.user_id?._id || c.user_id}`}
                  >
                    {c.user_id?.first_name ? `${c.user_id.first_name} ${c.user_id.last_name}` : "Thành viên"}
                  </Typography>

                  <Typography variant="caption" color="textSecondary">
                    {" - " + new Date(c.date_time).toLocaleString("vi-VN")}
                  </Typography>
                  
                  <Typography variant="body2">{c.comment}</Typography>   
                  <Divider />
                </div>
              ))
            ) : (
              <Typography variant="body2" style={{ fontStyle: "italic", color: "gray" }}>
                Chưa có bình luận nào.
              </Typography>
            )}
            
            <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
              <input 
                type="text" 
                placeholder="Viết bình luận..."
                value={commentInputs[photo._id] || ""} 
                onChange={(e) => handleInputChange(photo._id, e.target.value)}
                style={{ flexGrow: 1, padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
              />

              <button 
                onClick={() => handleSubmit(photo._id)}
                style={{ padding: "8px 16px", cursor: "pointer", backgroundColor: "#1976d2", color: "white", border: "none", borderRadius: "4px" }}
              >
                Đăng
              </button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}