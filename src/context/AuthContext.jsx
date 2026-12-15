import { createContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

 const [currentUser, setCurrentUser] = useState(() => {
  const savedUser = localStorage.getItem("kaiva_current_user");

  return savedUser ? JSON.parse(savedUser) : null;
});

 
  const register = (userData) => {
    const users =
      JSON.parse(localStorage.getItem("kaiva_users")) || [];

    const emailExists = users.find(
      (user) => user.email === userData.email
    );

    if (emailExists) {
      return {
        success: false,
        message: "Email already registered",
      };
    }

    users.push(userData);

    localStorage.setItem(
      "kaiva_users",
      JSON.stringify(users)
    );

    return {
      success: true,
      message: "Registration successful",
    };
  };

  const login = (email, password) => {
    const users =
      JSON.parse(localStorage.getItem("kaiva_users")) || [];

    const user = users.find(
      (u) =>
        u.email === email &&
        u.password === password
    );

    if (!user) {
      return {
        success: false,
        message: "Invalid email or password",
      };
    }

    localStorage.setItem(
      "kaiva_current_user",
      JSON.stringify(user)
    );

    setCurrentUser(user);

    return {
      success: true,
      user,
    };
  };

  const logout = () => {
    localStorage.removeItem("kaiva_current_user");
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        register,
        login,
        logout,
        isAuthenticated: !!currentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;