import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

function ContextProvider({ children }) {
  const [isLoggedin, setisLoggedin] = useState(true);
  
  
  useEffect(() => {
    setisLoggedin(!!localStorage.getItem("token"));
  }, []);
  return (
    <AuthContext.Provider value={{ isLoggedin, setisLoggedin }}>
      {children}
    </AuthContext.Provider>
  );
}

export default ContextProvider;
