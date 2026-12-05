import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer style={{
      background: "#0a0a0f",
      borderTop: "1px solid #2e2e3d",
      padding: "48px 0 28px",
    }}>
      <div className="lg:px-14 sm:px-8 px-5">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 32, marginBottom: 40 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 28, height: 28,
                background: "linear-gradient(135deg, #6c63ff, #ff6b6b)",
                borderRadius: 5,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M2 8h5M9 4l4 4-4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1rem", color: "#e8e8f0" }}>
                Tra<span style={{ color: "#6c63ff" }}>xl</span>
              </span>
            </div>
            <p style={{ color: "#555568", fontSize: "0.83rem", maxWidth: 220, lineHeight: 1.6 }}>
              Intelligent URL shortening with built-in analytics.
            </p>
          </div>

          {/* Links */}
          <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
            <div>
              <p style={{ fontFamily: "Space Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#555568", marginBottom: 14 }}>
                Product
              </p>
              {[{ label: "Home", to: "/" }, { label: "Dashboard", to: "/dashboard" }, { label: "About", to: "/about" }].map(l => (
                <Link key={l.to} to={l.to} style={{ display: "block", color: "#8888a0", fontSize: "0.87rem", marginBottom: 10, transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "#e8e8f0"}
                  onMouseLeave={e => e.target.style.color = "#8888a0"}
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <div>
              <p style={{ fontFamily: "Space Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#555568", marginBottom: 14 }}>
                Account
              </p>
              {[{ label: "Sign In", to: "/login" }, { label: "Sign Up", to: "/register" }].map(l => (
                <Link key={l.to} to={l.to} style={{ display: "block", color: "#8888a0", fontSize: "0.87rem", marginBottom: 10, transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "#e8e8f0"}
                  onMouseLeave={e => e.target.style.color = "#8888a0"}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div>
            <p style={{ fontFamily: "Space Mono, monospace", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#555568", marginBottom: 14 }}>
              Follow
            </p>
            <div style={{ display: "flex", gap: 14 }}>
              {[FaGithub, FaTwitter, FaLinkedin].map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: 36, height: 36,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "#1e1e28",
                  border: "1px solid #2e2e3d",
                  borderRadius: 8,
                  color: "#8888a0",
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#6c63ff"; e.currentTarget.style.color = "#6c63ff"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#2e2e3d"; e.currentTarget.style.color = "#8888a0"; }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid #1e1e28", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <span style={{ fontFamily: "Space Mono, monospace", fontSize: "0.7rem", color: "#555568" }}>
            © 2026 Traxl. All rights reserved.
          </span>
          <span style={{ fontFamily: "Space Mono, monospace", fontSize: "0.7rem", color: "#555568" }}>
            Built with ♥ for fast links
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
