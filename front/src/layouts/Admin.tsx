import { useLocation, Route, Routes, Navigate } from "react-router-dom";
import React, { useEffect, useRef, useMemo } from "react";
import { Container } from "reactstrap";


import AdminNavbar from "../components/Navbars/AdminNavbar";
import AdminFooter from "../components/Footers/AdminFooter";
import PrivateRoute from '../components/PrivateRoute';
import Sidebar from "../components/Sidebar/Sidebar";
const Mafias = React.lazy(() => import('../pages/admin/hub/Mafias'));
// import Mafias from '../pages/admin/hub/Mafias';
import User from "../pages/admin/User";
import Home from "../pages/admin/Home";

export default function AdminLayout() {
  const mainContent = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    if (location.search || location.hash) return;
    document.documentElement.scrollTop = 0;
    if (document.scrollingElement)
      document.scrollingElement.scrollTop = 0;
    if (mainContent.current)
      mainContent.current.scrollTop = 0;
  }, [location]);

  return (
    <>
      <Sidebar />
      <div className="main-content" ref={mainContent}>
        <AdminNavbar />
        <Routes>
          <Route path="home" element={<Home />} />
          <Route path="hub">
            <Route path="mafias" element={
              <PrivateRoute cache redirect="/admin/home" level={3} element={<Mafias />} />
            } />
            <Route path="*" element={<Navigate to="/admin/home" />} />
          </Route>
          <Route path="users">
            <Route path=":steam" element={<User />} />
          </Route>
          <Route path="*" element={<Navigate to="/admin/home" />} />
        </Routes>
        <Container fluid>
          <AdminFooter />
        </Container>
      </div>
    </>
  );
};