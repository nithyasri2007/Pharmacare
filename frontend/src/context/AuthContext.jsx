// import { useState, useEffect } from "react";
// import { authService } from "../services";
// import { AuthContext } from "./authContextDef";

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Check if user is logged in on mount
//     const initializeAuth = () => {
//       const currentUser = authService.getCurrentUser();
//       if (currentUser) {
//         setUser(currentUser);
//       }
//       setLoading(false);
//     };

//     initializeAuth();
//   }, []);

//   const login = async (credentials) => {
//     try {
//       const data = await authService.login(credentials);
//       if (data.success) {
//         setUser(data.data);
//         return { success: true };
//       }
//       return { success: false, message: data.message };
//     } catch (error) {
//       return { success: false, message: error.message || "Login failed" };
//     }
//   };

//   const register = async (userData) => {
//     try {
//       const data = await authService.register(userData);
//       if (data.success) {
//         // Auto login after registration
//         localStorage.setItem("token", data.data.token);
//         localStorage.setItem("user", JSON.stringify(data.data));
//         setUser(data.data);
//         return { success: true };
//       }
//       return { success: false, message: data.message };
//     } catch (error) {
//       return {
//         success: false,
//         message: error.message || "Registration failed",
//       };
//     }
//   };

//   const logout = () => {
//     authService.logout();
//     setUser(null);
//   };

//   const updateUser = (userData) => {
//     const updatedUser = { ...user, ...userData };
//     setUser(updatedUser);
//     localStorage.setItem("user", JSON.stringify(updatedUser));
//   };

//   const isAuthenticated = () => {
//     return !!user;
//   };

//   const isAdmin = () => {
//     return user?.role === "admin";
//   };

//   const isCustomer = () => {
//     return user?.role === "customer";
//   };

//   const value = {
//     user,
//     loading,
//     login,
//     register,
//     logout,
//     updateUser,
//     isAuthenticated,
//     isAdmin,
//     isCustomer,
//   };

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// };

import { useState, useEffect } from "react";
import { authService } from "../services";
import { AuthContext } from "./authContextDef";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = () => {
      const currentUser = authService.getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (credentials) => {
    try {
      const data = await authService.login(credentials);
      if (data.success) {
        setUser(data.data);
        console.log('User logged in:', data.data); // Debug log
        return { success: true };
      }
      return { success: false, message: data.message };
    } catch (error) {
      return { success: false, message: error.message || "Login failed" };
    }
  };

  const register = async (userData) => {
    try {
      const data = await authService.register(userData);
      if (data.success) {
        localStorage.setItem("token", data.data.token);
        localStorage.setItem("user", JSON.stringify(data.data));
        setUser(data.data);
        return { success: true };
      }
      return { success: false, message: data.message };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Registration failed",
      };
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const updateUser = (userData) => {
    const updatedUser = { ...user, ...userData };
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  };

  const isAuthenticated = () => {
    const currentUser = user || authService.getCurrentUser();
    return !!currentUser;
  };
  
  const isAdmin = () => {
    const currentUser = user || authService.getCurrentUser();
    return currentUser?.role === "admin";
  };
  
  const isCustomer = () => {
    const currentUser = user || authService.getCurrentUser();
    return currentUser?.role === "customer";
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated,
    isAdmin,
    isCustomer,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
