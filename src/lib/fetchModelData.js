/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 */
import models from "../modelData/models";
import axios from "axios";

function fetchModel(url) {
  return new Promise(async (resolve, reject) => {
    if (url === "/user/list") {
      const response = await axios.get(
        "https://8hc9yk-8081.csb.app/api/user/list"
      );
      console.log(response.data);
      resolve(response.data);
    } else if (url.startsWith("/user/")) {
      const id = url.split("/")[2];
      const response = await axios.get(
        `https://8hc9yk-8081.csb.app/api/user/${id}`
      );

      resolve(response.data);
    } else if (url.startsWith("/photosOfUser/")) {
      const id = url.split("/")[2];
      const response = await axios.get(
        `https://8hc9yk-8081.csb.app/api/photo/photoOfUser/${id}`
      );
      resolve(response.data);
      console.log(response.data);
    } else {
      reject(new Error("404 Not Found"));
    }
  });
}

export default fetchModel;
