import { createContext, useState, useEffect, useCallback } from "react";
import { login as loginApi, register as registerApi } from "../api/auth.api";
import { getMe } from "../api/user.api";
import { setToken, getToken, removeToken } from "../services/token.service";
import { connectSocket, disconnectSocket } from "../services/socket.service";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    removeToken();
    setUser(null);
    disconnectSocket();
  }, []);

  const handleSocketMessage = useCallback((data) => {
    if (data.event === "force_logout") {
      window.dispatchEvent(
        new CustomEvent("auth:force-logout", {
          detail: { reason: data?.payload?.reason || "Votre compte a été suspendu." },
        })
      );
    }
  }, []);

  useEffect(() => {
    const handler = (e) => {
      alert(e?.detail?.reason || "Déconnexion");
      logout();
    };
    window.addEventListener("auth:force-logout", handler);
    return () => window.removeEventListener("auth:force-logout", handler);
  }, [logout]);

  useEffect(() => {
    const loadUser = async () => {
      const token = getToken();
      if (token) {
        try {
          const response = await getMe();
          setUser(response.data);
          connectSocket(token, handleSocketMessage);
        } catch {
          logout();
        }
      }
      setLoading(false);
    };
    loadUser();

    return () => disconnectSocket();
  }, [handleSocketMessage, logout]);

  const login = async (credentials) => {
    const response = await loginApi(credentials);
    setToken(response.data.access_token);
    const me = await getMe();
    setUser(me.data);
    connectSocket(response.data.access_token, handleSocketMessage);
  };

  const register = async (userData) => {
    await registerApi(userData);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
