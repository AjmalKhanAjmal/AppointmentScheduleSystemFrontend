import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken) {
      setIsLoggedIn(true);
      setToken(storedToken);
      setUser(storedUser);
    }
  }, []);

  const login = (userToken, userName) => {
    setIsLoggedIn(true);
    setToken(userToken);
    setUser(userName);

    localStorage.setItem("token", userToken);
    localStorage.setItem("user", userName);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setToken(null);
    setUser(null);

    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{
      isLoggedIn,
      token,
      user,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
