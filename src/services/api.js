import axios from "axios";

const api = axios.create({
     baseURL: "http://localhost:3000",
});

api.interceptors.request.use((config) => {
     const userData = localStorage.getItem(
          "devburger:userData"
     );

     if (userData) {
          try {
               const user = JSON.parse(userData);

               if (user?.token) {
                    config.headers.Authorization =
                         `Bearer ${user.token}`;
               }
          } catch {
               localStorage.removeItem(
                    "devburger:userData"
               );
          }
     }

     return config;
});

export default api;

