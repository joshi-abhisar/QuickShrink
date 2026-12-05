import React from "react";
import { motion } from "framer-motion";
import { FaLink, FaShareAlt, FaEdit, FaChartLine } from "react-icons/fa";

const sections = [
  {
    icon: FaLink, label: "Simple URL Shortening", color: "#6c63ff",
    desc: "Experience the ease of creating short, memorable URLs in just a few clicks. Paste, shrink, share — without friction.",
  },
  {
    icon: FaChartLine, label: "Powerful Analytics", color: "#00d9a0",
    desc: "Gain insights into your link performance. Track clicks, geographical data, and referral sources in real time.",
  },
  {
    icon: FaEdit, label: "Enhanced Security", color: "#ff6b6b",
    desc: "All shortened URLs are protected with robust encryption. Your data remains private and protected.",
  },
  {
    icon: FaShareAlt, label: "Fast & Reliable", color: "#f59e0b",
    desc: "Enjoy lightning-fast redirects on resilient infrastructure with 99.9% uptime, always.",
  },
];

const AboutPage = () => {
  return (
    <div style={{ background: "#0a0a0f", minHeight: "calc(100vh - 64px)" }}>
      {/* Hero */}
      <div style={{ position: "relative", overflow: "hidden", borderBottom: "1px solid #2e2e3d" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(#2e2e3d 1px, transparent 1px), linear-gradient(90deg, #2e2e3d 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          opacity: 0.2,
        }} />
        <div style={{
          position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
          width: 600, height: 300,
          background: "radial-gradient(ellipse, rgba(108,99,255,0.15) 0%, transparent 70%)",
        }} />

        <div className="lg:px-14 sm:px-8 px-5" style={{ paddingTop: 72, paddingBottom: 72, position: "relative" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span style={{
              fontFamily: "Space Mono, monospace",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#6c63ff",
              display: "block",
              marginBottom: 14,
            }}>
              // About Traxl
            </span>
            <h1 style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              color: "#e8e8f0",
              letterSpacing: "-0.03em",
              marginBottom: 20,
              maxWidth: 600,
            }}>
              Rethinking how links are shared on the internet.
            </h1>
            <p style={{
              color: "#8888a0",
              fontSize: "0.97rem",
              lineHeight: 1.75,
              maxWidth: 560,
            }}>
              Traxl was built with one goal: make link management effortless and insightful. 
              We believe every URL you share should be clean, trackable, and reliable — at any scale.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Feature sections */}
      <div className="lg:px-14 sm:px-8 px-5" style={{ paddingTop: 64, paddingBottom: 80 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {sections.map((s, i) => (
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
                borderRadius: 14,
                padding: "32px 28px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{ position: "absolute", top: 0, left: 28, right: 28, height: 1, background: s.color, opacity: 0.4 }} />
              <div style={{
                width: 48, height: 48,
                background: `${s.color}14`,
                border: `1px solid ${s.color}30`,
                borderRadius: 10,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 20,
              }}>
                <s.icon style={{ color: s.color, fontSize: "1.2rem" }} />
              </div>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "#e8e8f0", marginBottom: 10, letterSpacing: "-0.01em" }}>
                {s.label}
              </h3>
              <p style={{ color: "#8888a0", fontSize: "0.87rem", lineHeight: 1.7 }}>
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mission statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            marginTop: 40,
            background: "linear-gradient(135deg, rgba(108,99,255,0.08), rgba(0,217,160,0.05))",
            border: "1px solid #3d3d54",
            borderRadius: 16,
            padding: "48px 40px",
            textAlign: "center",
          }}
        >
          <span style={{
            fontFamily: "Space Mono, monospace",
            fontSize: "0.65rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#00d9a0",
            display: "block",
            marginBottom: 14,
          }}>
            // Our mission
          </span>
          <p style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 700,
            fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)",
            color: "#e8e8f0",
            lineHeight: 1.45,
            letterSpacing: "-0.02em",
            maxWidth: 560,
            margin: "0 auto",
          }}>
            "Every link you share should tell a story — not just redirect traffic."
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;
