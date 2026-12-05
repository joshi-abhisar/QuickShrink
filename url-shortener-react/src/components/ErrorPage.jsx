import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ErrorPage = () => {
  return (
    <div style={{
      minHeight: "calc(100vh - 64px)",
      background: "#0a0a0f",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 20px",
      textAlign: "center",
    }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ fontFamily: "Space Mono, monospace", fontSize: "5rem", fontWeight: 700, color: "#2e2e3d", marginBottom: 16 }}>
          404
        </div>
        <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.6rem", color: "#e8e8f0", letterSpacing: "-0.02em", marginBottom: 12 }}>
          Page not found
        </h1>
        <p style={{ color: "#8888a0", fontSize: "0.9rem", marginBottom: 28 }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <button style={{
            background: "linear-gradient(135deg, #6c63ff, #8b73ff)",
            color: "white",
            fontFamily: "Syne, sans-serif",
            fontWeight: 700,
            fontSize: "0.9rem",
            padding: "11px 28px",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            boxShadow: "0 6px 20px rgba(108,99,255,0.3)",
          }}>
            ← Back to Home
          </button>
        </Link>
      </motion.div>
    </div>
  );
};

export default ErrorPage;
