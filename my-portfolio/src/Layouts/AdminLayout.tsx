import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import AdminNavBar from "../components/Admin/AdminNavBar";
import AdminSideBar from "../components/Admin/AdminSideBar";
import { useNavigate } from "react-router-dom";

import supabase from "./../supabase";
import { getAuth } from "firebase/auth";
export default function AdminLayout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    document.body.className = "dash";
  }, []);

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
      <AdminNavBar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
      />

      <div className="d-flex">
        <AdminSideBar isOpen={sidebarOpen} />
        <main
          className={`flex-grow-1 admin-content${sidebarOpen ? "" : " sidebar-is-closed"}`}
          id="content"
        >
          <Outlet />
        </main>
      </div>
    </>
  );
}
