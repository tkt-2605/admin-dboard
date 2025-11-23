// src/App.jsx
import { Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./pages/Home";
import User from "./pages/User";
import Projector from "./pages/Projector";
import Classroom from "./pages/Classroom";
import Button from "./pages/Button";
import Login from "./pages/Login";
import ForceChangePassword from "./pages/ForceChangePassword";

import PrivateRoute from "./components/PrivateRoute";
import api from "./api";

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem("user") || "null");
      setUser(u);
      const token = localStorage.getItem("token");
      if (token) api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } catch (e) {}
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    try {
      api.defaults.headers.common["Authorization"] = "";
    } catch (e) {}
    setUser(null);
    navigate("/", { replace: true });
  };

  // hide navbar on login and force-change pages
  const hideNavbar = ["/", "/force-change"].includes(location.pathname);

  const navItems = [
    { to: "/home", label: "Home" },
    { to: "/user", label: "User" },
    { to: "/projector", label: "Projector" },
    { to: "/classroom", label: "Classroom" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {!hideNavbar && (
        <>
          {/* Header */}
          <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                  Admin Panel
                </h1>
              </div>

              <nav className="mt-2 flex flex-col items-start gap-3 md:mt-0 md:flex-row md:items-center md:justify-between md:w-auto w-full">
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {navItems.map((item) => {
                    const isActive = location.pathname.startsWith(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={[
                          "rounded-lg px-3 py-2 text-sm font-medium transition",
                          isActive
                            ? "bg-blue-600 text-white shadow-sm"
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                        ].join(" ")}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3 md:ml-6">
                  {user?.name && (
                    <span className="hidden text-sm text-slate-600 md:inline">
                      Hi, <span className="font-medium text-slate-900">{user.name}</span>
                    </span>
                  )}
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-1"
                  >
                    Logout
                  </button>
                </div>
              </nav>
            </div>
          </header>
        </>
      )}

      <main className="mx-auto max-w-7xl px-4 py-6">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Login />} />
          <Route
            path="/force-change"
            element={
              <PrivateRoute>
                <ForceChangePassword />
              </PrivateRoute>
            }
          />

          {/* Protected Routes */}
          <Route
            path="/home"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />
          <Route
            path="/user"
            element={
              <PrivateRoute>
                <User />
              </PrivateRoute>
            }
          />
          <Route
            path="/projector"
            element={
              <PrivateRoute>
                <Projector />
              </PrivateRoute>
            }
          />
          <Route
            path="/classroom"
            element={
              <PrivateRoute>
                <Classroom />
              </PrivateRoute>
            }
          />
          <Route
            path="/buttons/:projectorId"
            element={
              <PrivateRoute>
                <Button />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
