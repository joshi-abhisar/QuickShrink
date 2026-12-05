import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useStoreContext } from "../contextApi/ContextApi";

const features = [
  {
    icon: "⚡",
    title: "Instant Shortening",
    desc: "Generate clean, compact URLs in milliseconds. No friction, no fuss — just paste and shrink.",
    accent: "#6c63ff",
  },
  {
    icon: "📊",
    title: "Deep Analytics",
    desc: "Track every click with precision. See referrers, geography, and time-based trends.",
    accent: "#00d9a0",
  },
  {
    icon: "🔐",
    title: "Secure by Default",
    desc: "Every link is encrypted end-to-end. Your URLs and data remain private and protected.",
    accent: "#ff6b6b",
  },
  {
    icon: "🚀",
    title: "Zero Downtime",
    desc: "Built on resilient infrastructure with 99.9% uptime. Your links are always live.",
    accent: "#f59e0b",
  },
];

const marqueeItems = ["URL Shortener", "Click Analytics", "Link Manager", "Fast Redirects", "Secure Links", "Custom Aliases"];

const stats = [
  { value: "10M+", label: "Links Created" },
  { value: "99.9%", label: "Uptime" },
  { value: "<50ms", label: "Redirect Speed" },
  { value: "150+", label: "Countries" },
];

const LandingPage = () => {
  const navigate = useNavigate();
  const { token } = useStoreContext();

  const handlePrimary = () => navigate(token ? "/dashboard" : "/register");
  const handleSecondary = () => navigate(token ? "/dashboard" : "/login");

  return (
    <div style={{ background: "#0a0a0f", minHeight: "calc(100vh - 64px)" }}>

      {/* Hero */}
      <div style={{ position: "relative", overflow: "hidden" }}>
        {/* Grid background */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(#2e2e3d 1px, transparent 1px), linear-gradient(90deg, #2e2e3d 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          opacity: 0.35,
        }} />
        {/* Glow */}
        <div style={{
          position: "absolute", top: "-60px", left: "50%", transform: "translateX(-50%)",
          width: "700px", height: "400px",
          background: "radial-gradient(ellipse, rgba(108,99,255,0.25) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div className="lg:px-14 sm:px-8 px-5 py-24 lg:py-32 relative">
          <div className="max-w-5xl mx-auto text-center">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 28 }}
            >
              <span className="pulse-dot" />
              <span style={{
                fontFamily: "Space Mono, monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#8888a0",
                border: "1px solid #2e2e3d",
                padding: "4px 14px",
                borderRadius: 100,
                background: "rgba(30,30,40,0.8)",
              }}>
                Intelligent Link Management
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 800,
                fontSize: "clamp(2.4rem, 6vw, 4.2rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "#e8e8f0",
                marginBottom: 24,
              }}
            >
              Shrink links.{" "}
              <span style={{ color: "#6c63ff" }}>Track</span>{" "}
              everything.
              <br />
              <span style={{
                background: "linear-gradient(90deg, #ff6b6b, #6c63ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Own your reach.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              style={{
                color: "#8888a0",
                fontSize: "1.05rem",
                lineHeight: 1.7,
                maxWidth: 520,
                margin: "0 auto 40px",
                fontWeight: 400,
              }}
            >
              Traxl transforms long, messy URLs into clean, trackable links — with real-time analytics built in.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}
            >
              <button
                onClick={handlePrimary}
                style={{
                  background: "linear-gradient(135deg, #6c63ff, #8b73ff)",
                  color: "white",
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  padding: "13px 32px",
                  borderRadius: 8,
                  border: "none",
                  cursor: "pointer",
                  letterSpacing: "0.02em",
                  boxShadow: "0 8px 30px rgba(108,99,255,0.3)",
                  transition: "transform 0.15s, opacity 0.2s",
                }}
                onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
                onMouseLeave={e => e.target.style.transform = "translateY(0)"}
              >
                {token ? "Go to Dashboard →" : "Start for Free →"}
              </button>
              <button
                onClick={handleSecondary}
                style={{
                  background: "transparent",
                  color: "#e8e8f0",
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  padding: "12px 30px",
                  borderRadius: 8,
                  border: "1px solid #3d3d54",
                  cursor: "pointer",
                  letterSpacing: "0.02em",
                  transition: "border-color 0.2s, color 0.2s",
                }}
                onMouseEnter={e => { e.target.style.borderColor = "#6c63ff"; e.target.style.color = "#6c63ff"; }}
                onMouseLeave={e => { e.target.style.borderColor = "#3d3d54"; e.target.style.color = "#e8e8f0"; }}
              >
                {token ? "Create Short Link" : "Sign In"}
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Marquee ticker */}
      <div style={{
        borderTop: "1px solid #2e2e3d",
        borderBottom: "1px solid #2e2e3d",
        background: "#111118",
        overflow: "hidden",
        padding: "12px 0",
      }}>
        <div className="marquee-track" style={{ display: "inline-flex", gap: 0 }}>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} style={{
              fontFamily: "Space Mono, monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#555568",
              padding: "0 32px",
              borderRight: "1px solid #2e2e3d",
            }}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="lg:px-14 sm:px-8 px-5 py-16" style={{ borderBottom: "1px solid #2e2e3d" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 1, background: "#2e2e3d", border: "1px solid #2e2e3d", borderRadius: 12, overflow: "hidden" }}>
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{ background: "#0a0a0f", padding: "32px 24px", textAlign: "center" }}
            >
              <div style={{ fontFamily: "Space Mono, monospace", fontWeight: 700, fontSize: "2rem", color: "#6c63ff", marginBottom: 6 }}>
                {s.value}
              </div>
              <div style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.8rem", color: "#8888a0", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="lg:px-14 sm:px-8 px-5 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 48 }}
        >
          <span style={{
            fontFamily: "Space Mono, monospace",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#6c63ff",
            display: "block",
            marginBottom: 12,
          }}>
            // Features
          </span>
          <h2 style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
            color: "#e8e8f0",
            letterSpacing: "-0.02em",
            maxWidth: 480,
          }}>
            Everything you need to manage links at scale.
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-hover"
              style={{
                background: "#111118",
                border: "1px solid #2e2e3d",
                borderRadius: 12,
                padding: "28px 24px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* accent top line */}
              <div style={{ position: "absolute", top: 0, left: 24, right: 24, height: 1, background: f.accent, opacity: 0.5 }} />
              <div style={{ fontSize: "1.8rem", marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "#e8e8f0", marginBottom: 10, letterSpacing: "-0.01em" }}>
                {f.title}
              </h3>
              <p style={{ color: "#8888a0", fontSize: "0.88rem", lineHeight: 1.7 }}>
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA bottom */}
      <div className="lg:px-14 sm:px-8 px-5 py-20" style={{ borderTop: "1px solid #2e2e3d" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background: "linear-gradient(135deg, rgba(108,99,255,0.12), rgba(255,107,107,0.08))",
            border: "1px solid #3d3d54",
            borderRadius: 16,
            padding: "56px 40px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{
            position: "absolute", top: -40, right: -40,
            width: 200, height: 200,
            background: "radial-gradient(circle, rgba(108,99,255,0.15), transparent 70%)",
          }} />
          <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: "#e8e8f0", letterSpacing: "-0.02em", marginBottom: 14 }}>
            Ready to shrink your first link?
          </h2>
          <p style={{ color: "#8888a0", marginBottom: 28, fontSize: "0.95rem" }}>
            Join thousands of creators and teams who use Traxl every day.
          </p>
          <button
            onClick={handlePrimary}
            style={{
              background: "linear-gradient(135deg, #6c63ff, #8b73ff)",
              color: "white",
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: "0.95rem",
              padding: "13px 36px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              boxShadow: "0 8px 30px rgba(108,99,255,0.35)",
              transition: "transform 0.15s",
            }}
            onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.target.style.transform = "translateY(0)"}
          >
            {token ? "Open Dashboard →" : "Create Free Account →"}
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;
