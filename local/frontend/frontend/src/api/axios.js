// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:5000/api",
// });

// export default API;


import axios from "axios";

// Use deployed backend URL from environment variable
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL + "/api",
});

export default API;
