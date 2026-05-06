import React, { useState, useEffect } from "react";
import fetchModel from "../../lib/fetchModelData";
import { useParams, Link } from "react-router-dom";
import TopBar from "../TopBar";
import { Typography, Card, CardContent, Button } from "@mui/material";

export default function UserDetail2() {
  const { userId } = useParams();
  const [userData, setUserData] = useState([]);

  useEffect(() => {
    fetchModel(`/user/${userId}`).then((data) => {
      setUserData(data);
    });
  }, [userId]);

  if (!userData) return <Typography>Đang tải thông tin chi tiết...</Typography>;

  return (
    <>
      <Card variant="outlined" style={{ margin: "20px", border: "none" }}>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            {userData.first_name} {userData.last_name}
          </Typography>

          <Typography variant="subtitle1" color="textSecondary">
            <b>Nghề nghiệp:</b> {userData.occupation}
          </Typography>

          <Typography variant="subtitle1" color="textSecondary">
            <b>Địa điểm:</b> {userData.location}
          </Typography>

          <Typography
            variant="body1"
            style={{ marginTop: "15px", fontStyle: "italic" }}
          >
            <b>Mô tả:</b> {userData.description}
          </Typography>

          <Link to={`/photos/${userId}`}>
            <button type="button">Xem ảnh của {userData?.first_name}</button>
          </Link>
        </CardContent>
      </Card>
    </>
  );
}
