import axios from "axios";

function fetchModel(url) {
  return new Promise(async (resolve, reject) => {
    const token = localStorage.getItem("token");
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      if (url === "/user/list") {
        const response = await axios.get("http://localhost:8081/api/user/list", config);
        resolve(response.data);
      } else if (url.startsWith("/user/")) {
        const id = url.split("/")[2];
        const response = await axios.get(`http://localhost:8081/api/user/${id}`, config);
        resolve(response.data);
      } else if (url.startsWith("/photosOfUser/")) {
        const id = url.split("/")[2];
        const response = await axios.get(`http://localhost:8081/api/photo/photoOfUser/${id}`, config);
        resolve(response.data);
      } else {
        reject(new Error("404 Not Found"));
      }
    } catch (error) {

      console.error("Fetch error:", error);
      reject(error);
    }
  });
}

export default fetchModel;