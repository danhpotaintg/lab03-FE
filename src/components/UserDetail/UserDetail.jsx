import React from "react";
import {Typography} from "@mui/material";

import "./styles.css";
import {useParams, Link} from "react-router-dom";
import models from "../../modelData/models";
import TopBar from "../TopBar";

/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
    const {userId} = useParams();
    const userData = models.userModel(userId);

    if (!userData) {
        return <Typography variant="h6">User not found</Typography>;
    }  

    return (
        <>
          <TopBar name={userData.first_name + " " + userData.last_name}/>

          <Typography variant="h4" gutterBottom>
              {userData.first_name} {userData.last_name}
          </Typography>
          
          <Typography variant="subtitle1" color="textSecondary">
              <b>Nghề nghiệp:</b> {userData.occupation}
          </Typography>

          <Typography variant="subtitle1" color="textSecondary">
              <b>Địa điểm:</b> {userData.location}
          </Typography>

          <Typography variant="body1" style={{ marginTop: "15px", fontStyle: "italic" }}>
              <b>Mô tả:</b> {userData.description}
          </Typography>

          <Link to={`/photos/${userId}`}>
              <button type="button">
                  Xem ảnh của {userData.first_name}
              </button>
          </Link>
        </>
    );
}

export default UserDetail;
