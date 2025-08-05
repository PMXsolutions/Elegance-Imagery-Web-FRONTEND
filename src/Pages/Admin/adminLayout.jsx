import AdminSidebar from "../../Components/AdminSidebar";
import React, { useEffect, useState } from "react";
import AdminNavbar from "../../Components/adminNavbar";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import FallBack from "../FallBack";
import routes from "../../Routes";
// import styles from "./AdminLayout.module.css";
import "rsuite/dist/rsuite.min.css";

const AdminWrapper = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user || user?.role !== "GlobalAdmin") {
      localStorage.clear();
      navigate("/admin");
    }
  }, [navigate, user]); // Include dependencies in the dependency array

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const getRoutes = (routes) => {
    return routes.map((prop, key) => {
      if (prop.layout === "/app") {
        return (
          <Route
            path={`/${prop.path}`}
            element={prop && prop.component}
            key={key}
          />
        );
      } else {
        return null;
      }
    });
  };

  return (
    <div className="bg-light dark:text-bodydark">
      {/* <!-- ===== Page Wrapper Start ===== --> */}
      <div className="flex h-screen overflow-hidden ">
        {/* <!-- ===== Sidebar Start ===== --> */}
        <AdminSidebar
          setSidebarOpen={setSidebarOpen}
          sidebarOpen={sidebarOpen}
        />
        {/* <!-- ===== Sidebar End ===== --> */}

        {/* <!-- ===== Content Area Start ===== --> */}
        <div className="relative flex flex-1 flex-col  overflow-x-hidden">
          {/* <!-- ===== Header Start ===== --> */}
          <AdminNavbar
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
          />
          {/* <!-- ===== Header End ===== --> */}

          {/* <!-- ===== Main Content Start ===== --> */}
          <main>
            <div className="mx-auto max-w-screen-2xl p-4 md:p-6  2xl:p-10  h-screen">
              <React.Suspense fallback={<FallBack />}>
                <Routes>
                  {getRoutes(routes)}
                  <Route path="/" element={<Navigate to="/" />} />
                </Routes>
              </React.Suspense>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminWrapper;
