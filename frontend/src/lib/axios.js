import axios from "axios";
//в profuction нет ничего под название localhost поэтому нам нужн осделать его динамическим 
const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:5001/api" :"/api";

const api = axios.create({
    baseURL : BASE_URL,
});

export default api;