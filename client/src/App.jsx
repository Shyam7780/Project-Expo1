import { useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import UploadPage from "./pages/UploadPage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import SupportPage from "./pages/SupportPage.jsx";
import AdminSupport from "./pages/AdminSupport.jsx";
import Login from "./pages/Login.jsx";
import PhoneVerify from "./pages/PhoneVerify.jsx";

// Sirf localhost par login/OTP apne aap bypass ho jayega; live site par normal chalega
const IS_LOCAL =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";

function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  const loc = useLocation();

  if (IS_LOCAL) return <Layout>{children}</Layout>;
  if (loading) return <div className="center-load"><span className="spinner dark" /></div>;
  if (!user) return <Navigate to="/login" state={{ from: loc.pathname }} replace />;
  return <Layout>{children}</Layout>;
}

function RequirePhone({ children }) {
  const { user } = useAuth();
  const loc = useLocation();

  if (IS_LOCAL) return children;
  if (!user?.phoneVerified) return <Navigate to="/verify-phone" state={{ from: loc.pathname }} replace />;
  return children;
}

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
      {/* Localhost par /login kholne par bhi seedha Home (/) par bhej dega */}
      <Route path="/login" element={IS_LOCAL ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/" element={<RequireAuth><Home /></RequireAuth>} />
      <Route path="/found" element={<RequireAuth><UploadPage /></RequireAuth>} />
      <Route path="/verify-phone" element={<RequireAuth><PhoneVerify /></RequireAuth>} />
      <Route path="/search" element={<RequireAuth><RequirePhone><SearchPage /></RequirePhone></RequireAuth>} />
      <Route path="/support" element={<RequireAuth><SupportPage /></RequireAuth>} />
      <Route path="/admin" element={<RequireAuth><AdminSupport /></RequireAuth>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}