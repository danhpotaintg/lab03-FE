import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Divider, List, ListItem, ListItemText } from "@mui/material";
import fetchModel from "../../lib/fetchModelData";
import { Typography } from "@mui/material";

function UserList2() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchModel("/user/list").then((data) => {
      setUsers(data);
    });
    fetchModel("/user/list");
  }, []);

  if (users.length === 0)
    return <Typography>Đang tải danh sách người dùng...</Typography>;

  return (
    <List component="nav">
      {users.map((item) => (
        <React.Fragment key={item._id}>
          <ListItem button component={Link} to={`/users/${item._id}`}>
            <ListItemText primary={item.first_name} />
          </ListItem>
          <Divider />
        </React.Fragment>
      ))}
    </List>
  );
}

export default UserList2;
