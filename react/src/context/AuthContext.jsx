import { createContext, useState, useEffect } from "react";
import { login as loginApi, register as registerApi } from "../api/auth.api";
import { getMe } from "../api/user.api";
import { setToken, getToken, removeToken } from "../services/token.service";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const token = getToken();
      if (token) {
        try {
          const response = await getMe();
          setUser(response.data);
        } catch {
          removeToken();
        }
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const login = async (credentials) => {
    const response = await loginApi(credentials);
    setToken(response.data.access_token);
    const me = await getMe();
    setUser(me.data);
  };

  const register = async (userData) => {
    await registerApi(userData);
  };

  const logout = () => {
    removeToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};