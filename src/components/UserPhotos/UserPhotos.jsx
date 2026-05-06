import React from "react";
import { Typography, CardMedia, CardContent, Card, Divider, ListItem, ListItemText} from "@mui/material";

import "./styles.css";
import {useParams, Link} from "react-router-dom";
import models from "../../modelData/models";
import TopBar from "../TopBar";
/**
 * Define UserPhotos, a React component of Project 4.
 */
function UserPhotos () {

    const {userId} = useParams();
    const userPhotoData = models.photoOfUserModel(userId);
    const userData = models.userModel(userId);

    if (!userPhotoData || userPhotoData.length === 0) {
      return <Typography variant="h6">Người dùng này chưa có ảnh nào.</Typography>;
    }

    return (
      <div>
        <h1>
          Kho ảnh của {userData.first_name} {userData.last_name}
        </h1>

        <TopBar photo={userData.first_name + " " + userData.last_name}/>
        {userPhotoData.map((photo) => (
          <Card key={photo._id} style={{ marginBottom: "20px" }}>

          <CardMedia
              component="img"
              image={`/images/${photo.file_name}`}
              alt={photo.file_name}
            />
            
            <CardContent>
              <Typography variant="caption" display="block" gutterBottom>
                <b>Ngày đăng:</b> {new Date(photo.date_time).toLocaleString("vi-VN")}
              </Typography>

              <Typography variant="h6" style={{ marginTop: "10px" }}>Bình luận:</Typography>
              {photo.comments ? (
                photo.comments.map((comment) => (
                  <div key={comment._id} style={{ marginBottom: "10px", paddingLeft: "10px" }}>

                    <Typography variant="subtitle2" color="primary" 
                      button component={Link} to={`/users/${comment.user._id}`}
                    >

                      {comment.user.first_name} {comment.user.last_name}
                    </Typography>

                    <Typography variant="caption" color="textSecondary">
                       {" - " + new Date(comment.date_time).toLocaleString("vi-VN")}
                    </Typography>

                    <Typography variant="body2">
                      {comment.comment}
                    </Typography>

                    <Divider/>
                  </div>
                ))
              ) : (
                <Typography variant="body2">Chưa có bình luận nào.</Typography>
              )}
            </CardContent>
          </Card>
        ))}

      </div>
  
    );
}

export default UserPhotos;
