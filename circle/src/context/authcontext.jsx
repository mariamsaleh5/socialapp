import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [userToken, setUserToken] = useState(
    localStorage.getItem("token")
  );

  const [user, setUser] = useState(null);

 
  useEffect(() => {
    if (userToken) {
      localStorage.setItem("token", userToken);
    } else {
      localStorage.removeItem("token");
      setUser(null);
    }
  }, [userToken]);

  return (
    <AuthContext.Provider
      value={{
        userToken,
        setUserToken,
        user,
        setUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}