import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion';

const ShortenUrlPage = () => {
    const { url } = useParams();
    const [expired, setExpired] = useState(false);
    const [notFound, setNotFound] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const redirectHandler = async () => {
        if (!url) return;
        try {
          const response = await fetch(import.meta.env.VITE_BACKEND_URL + `/${url}`, {
            method: "GET",
            redirect: "manual",
          });
          if (response.status === 410) {
            setExpired(true);
            setLoading(false);
            return;
          }
          if (response.status === 404) {
            setNotFound(true);
            setLoading(false);
            return;
          }
          window.location.href = import.meta.env.VITE_BACKEND_URL + `/${url}`;
        } catch (error) {
          setNotFound(true);
          setLoading(false);
        }
      };
      redirectHandler();
    }, [url]);

  if (expired) {
    return (
      <div style={{ minHeight: "100vh", background: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ background: "#111118", border: "1px solid #2e2e3d", borderRadius: 12, padding: "34px 28px", width: "100%", maxWidth: 460, textAlign: "center" }}
        >
          <span style={{ fontFamily: "Space Mono, monospace", fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#ff6b6b" }}>
            // Expired
          </span>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, color: "#e8e8f0", marginTop: 10, marginBottom: 8 }}>
            This link has expired
          </h1>
          <p style={{ color: "#8888a0", fontSize: "0.9rem" }}>
            The creator set an expiration date for this URL.
          </p>
        </motion.div>
      </div>
    );
  }

  if (notFound) {
    return <p style={{ color: "#e8e8f0", background: "#0a0a0f", minHeight: "100vh", padding: 24 }}>Link not found.</p>;
  }

  return <p style={{ color: "#e8e8f0", background: "#0a0a0f", minHeight: "100vh", padding: 24 }}>{loading ? "Redirecting..." : ""}</p>;
}

export default ShortenUrlPage