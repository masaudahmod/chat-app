"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/firebase.config";

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  userId: string | null;
  userEmail: string | null;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  userId: null,
  userEmail: null,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setIsLoading(false);

      if (firebaseUser) {
        console.log("✅ Logged in as:", firebaseUser.email);
      } else {
        console.log("⛔ Not logged in");
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        userId: user?.uid ?? null,
        userEmail: user?.email ?? null,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);