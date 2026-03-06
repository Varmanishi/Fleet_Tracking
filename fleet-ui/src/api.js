import axios from "axios";

export default axios.create({
  baseURL: "http://13.51.13.173:3000/api/vehicles"
});
