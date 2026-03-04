import { createContext, useState, useEffect } from "react";

export const authContext = createContext();

export default function AuthContextProvider({ children }) {
  const [userToken, setUserToken] = useState(
    localStorage.getItem("token") || null,
  );

  useEffect(() => {
    if (userToken) {
      localStorage.setItem("token", userToken);
    } else {
      localStorage.removeItem("token");
    }
  }, [userToken]);

  return (
    <authContext.Provider value={{ userToken, setUserToken }}>
      {children}
    </authContext.Provider>
  );
}
