import React, { useEffect } from "react";
import NavBar from "./NavBar";
import Footer from "../Footer";
import useAuth, { setAuthHeaders } from "@/state/auth";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, fetchUserData } = useAuth();

  //fetch user Data if not done yet
  useEffect(() => {
    if (!isAuthenticated) {
      const token = sessionStorage.getItem("token");
      if (token) {
        setAuthHeaders(token);
        fetchUserData();
      }
    }
  }, [fetchUserData, isAuthenticated]);

  return (
    <>
      <NavBar />
      {children}
      <Footer />
    </>
  );
}
