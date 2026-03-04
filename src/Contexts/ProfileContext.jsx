import { createContext, useContext, useEffect, useState } from "react";
import { getMyProfile } from "../services/authServices";
import { authContext } from "./AuthContext";

export const profileContext = createContext();
export default function ProfileContextProvider({ children }) {
  const [profileData, setProfileData] = useState(null);
  const { userToken } = useContext(authContext);
  async function fetchProfileData() {
    try {
      const { data } = await getMyProfile(userToken);

      setProfileData(data.user);
    } catch (error) {
      console.log(
        error.response?.data?.message ||
          error.message ||
          error.response?.data?.errors,
      );
    }
  }

  useEffect(() => {
    if (userToken) {
      fetchProfileData();
    } else {
      setProfileData(null);
    }
  }, [userToken]);
  return (
    <profileContext.Provider value={{ profileData, setProfileData }}>
      {children}
    </profileContext.Provider>
  );
}
