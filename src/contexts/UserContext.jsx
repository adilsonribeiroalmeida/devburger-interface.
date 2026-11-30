import {
     createContext,
     useContext,
     useState,
     useEffect,
} from "react";

const UserContext = createContext(null);

export function UserProvider({ children }) {
     const [userInfo, setUserInfo] = useState({});

     function putUserData(userData) {
          setUserInfo(userData);

          localStorage.setItem(
               "devburger:userData",
               JSON.stringify(userData)
          );
     }

     function logout() {
          setUserInfo({});

          localStorage.removeItem("devburger:userData");
          localStorage.removeItem("devburger:token");
          localStorage.removeItem("token");
     }

     useEffect(() => {
          const userInfoLocalStorage = localStorage.getItem(
               "devburger:userData"
          );

          if (userInfoLocalStorage) {
               try {
                    setUserInfo(JSON.parse(userInfoLocalStorage));
               } catch {
                    localStorage.removeItem("devburger:userData");
               }
          }
     }, []);

     return (
          <UserContext.Provider
               value={{ userInfo, putUserData, logout }}
          >
               {children}
          </UserContext.Provider>
     );
}

export function useUser() {
     const context = useContext(UserContext);

     if (!context) {
          throw new Error(
               "useUser deve ser usado dentro do UserProvider"
          );
     }

     return context;
}