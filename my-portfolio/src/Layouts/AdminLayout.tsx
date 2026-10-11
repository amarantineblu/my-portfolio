import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import AdminNavBar from "../components/Admin/AdminNavBar";
import AdminSideBar from "../components/Admin/AdminSideBar";
import { useNavigate } from "react-router-dom";

import supabase from "./../supabase";
import { getAuth } from "firebase/auth";
import { auth } from "./../firebase";

import { Helmet } from "react-helmet-async";
export default function AdminLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    const mainEl = document.querySelector("main");
    if (mainEl) {
      mainEl.classList.add("flex-grow-1");
      mainEl.id = "content";
    }

    document.body.className = "dash";

  });

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      const auth = getAuth();
  
      if (!user && !auth.currentUser) {
        navigate("/login"); // redirect if not authenticated
      }
    };
  
    checkAuth();
  }, [navigate]);
  return (
    <>
      <AdminNavBar />

      <div className="d-flex">
        <AdminSideBar collapsed={false} />
        <main className="flex-grow-1" id="content">
          <Outlet />
        </main>
      </div>
    </>
  );
}
