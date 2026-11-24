import { createContext, useContext, useState } from "react";

const UserContext = createContext(null);

export function UserProvider({ children }) {
     const [userInfo, setUserInfo] = useState({
          id: 1,
          name: "Adilson",
     });

     return (
          <UserContext.Provider value={{ userInfo, setUserInfo }}>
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