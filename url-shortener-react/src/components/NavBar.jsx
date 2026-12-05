import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoIosMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { useStoreContext } from "../contextApi/ContextApi";

const Navbar = () => {
  const navigate = useNavigate();
  const { token, setToken } = useStoreContext();
  const path = useLocation().pathname;
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onLogOutHandler = () => {
    setToken(null);
    localStorage.removeItem("JWT_TOKEN");
    navigate("/login");
  };

  return (
    <nav
      style={{
        background: scrolled
          ? "rgba(10,10,15,0.95)"
          : "rgba(10,10,15,0.8)",
        backdropFilter: "blur(16px)",
        borderBottom: scrolled ? "1px solid #2e2e3d" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
      className="h-16 z-50 flex items-center sticky top-0"
    >
      <div className="lg:px-14 sm:px-8 px-4 w-full flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div style={{
            width: 32, height: 32,
            background: "linear-gradient(135deg, #6c63ff, #ff6b6b)",
            borderRadius: 6,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 8h5M9 4l4 4-4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.15rem", letterSpacing: "-0.01em", color: "#e8e8f0" }}>
            Tra<span style={{ color: "#6c63ff" }}>xl</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden sm:flex items-center gap-8">
          {[{ label: "Home", to: "/" }, { label: "About", to: "/about" }, ...(token ? [{ label: "Dashboard", to: "/dashboard" }] : [])].map(({ label, to }) => (
            <li key={to}>
              <Link
                to={to}
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontWeight: 500,
                  fontSize: "0.9rem",
                  color: path === to ? "#e8e8f0" : "#8888a0",
                  letterSpacing: "0.01em",
                  transition: "color 0.2s",
                  position: "relative",
                }}
              >
                {label}
                {path === to && (
                  <span style={{
                    position: "absolute", bottom: -4, left: 0, right: 0, height: 1,
                    background: "#6c63ff",
                  }} />
                )}
              </Link>
            </li>
          ))}

          {!token ? (
            <Link to="/register">
              <button style={{
                background: "linear-gradient(135deg, #6c63ff, #8b73ff)",
                color: "white",
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
                fontSize: "0.85rem",
                padding: "8px 22px",
                borderRadius: 6,
                border: "none",
                cursor: "pointer",
                letterSpacing: "0.02em",
                transition: "opacity 0.2s, transform 0.15s",
              }}
              onMouseEnter={e => { e.target.style.opacity = 0.85; e.target.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.target.style.opacity = 1; e.target.style.transform = "translateY(0)"; }}
              >
                Sign Up
              </button>
            </Link>
          ) : (
            <button
              onClick={onLogOutHandler}
              style={{
                background: "transparent",
                color: "#ff6b6b",
                fontFamily: "Syne, sans-serif",
                fontWeight: 600,
                fontSize: "0.85rem",
                padding: "7px 20px",
                borderRadius: 6,
                border: "1px solid rgba(255,107,107,0.3)",
                cursor: "pointer",
                letterSpacing: "0.02em",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.target.style.background = "rgba(255,107,107,0.08)"; }}
              onMouseLeave={e => { e.target.style.background = "transparent"; }}
            >
              Log Out
            </button>
          )}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setNavbarOpen(!navbarOpen)}
          className="sm:hidden"
          style={{ color: "#e8e8f0", background: "none", border: "none", cursor: "pointer" }}
        >
          {navbarOpen ? <RxCross2 size={24} /> : <IoIosMenu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      {navbarOpen && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0,
          background: "rgba(10,10,15,0.98)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid #2e2e3d",
          padding: "20px 24px",
          display: "flex", flexDirection: "column", gap: 16,
        }}>
          {[{ label: "Home", to: "/" }, { label: "About", to: "/about" }, ...(token ? [{ label: "Dashboard", to: "/dashboard" }] : [])].map(({ label, to }) => (
            <Link key={to} to={to} onClick={() => setNavbarOpen(false)}
              style={{ color: path === to ? "#e8e8f0" : "#8888a0", fontFamily: "Syne, sans-serif", fontWeight: 600 }}>
              {label}
            </Link>
          ))}
          {!token ? (
            <Link to="/register" onClick={() => setNavbarOpen(false)}>
              <button style={{ background: "#6c63ff", color: "white", fontFamily: "Syne, sans-serif", fontWeight: 700, padding: "9px 22px", borderRadius: 6, border: "none", cursor: "pointer" }}>
                Sign Up
              </button>
            </Link>
          ) : (
            <button onClick={onLogOutHandler} style={{ background: "transparent", color: "#ff6b6b", fontFamily: "Syne, sans-serif", fontWeight: 600, padding: "8px 0", border: "none", cursor: "pointer", textAlign: "left" }}>
              Log Out
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
