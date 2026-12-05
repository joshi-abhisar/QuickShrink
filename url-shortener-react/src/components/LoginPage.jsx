import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import TextField from './TextField';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import toast from 'react-hot-toast';
import { useStoreContext } from '../contextApi/ContextApi';
import { motion } from 'framer-motion';

const LoginPage = () => {
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);
  const { setToken } = useStoreContext();

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { username: "", password: "" },
    mode: "onTouched",
  });

  const loginHandler = async (data) => {
    setLoader(true);
    try {
      const { data: response } = await api.post("/api/auth/login", data);
      setToken(response.token);
      localStorage.setItem("JWT_TOKEN", JSON.stringify(response.token));
      toast.success("Welcome back!");
      reset();
      navigate("/dashboard");
    } catch (error) {
      toast.error("Invalid credentials.");
    } finally {
      setLoader(false);
    }
  };

  return (
    <div style={{
      minHeight: "calc(100vh - 64px)",
      background: "#0a0a0f",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 20px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* BG glow */}
      <div style={{
        position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
        width: 500, height: 300,
        background: "radial-gradient(ellipse, rgba(108,99,255,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          width: "100%", maxWidth: 420,
          background: "#111118",
          border: "1px solid #2e2e3d",
          borderRadius: 16,
          padding: "40px 36px",
          position: "relative",
        }}
      >
        {/* Top accent */}
        <div style={{
          position: "absolute", top: 0, left: 32, right: 32, height: 1,
          background: "linear-gradient(90deg, transparent, #6c63ff, transparent)",
        }} />

        <div style={{ marginBottom: 32 }}>
          <span style={{
            fontFamily: "Space Mono, monospace",
            fontSize: "0.65rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#6c63ff",
            display: "block",
            marginBottom: 10,
          }}>
            // auth
          </span>
          <h1 style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 800,
            fontSize: "1.8rem",
            color: "#e8e8f0",
            letterSpacing: "-0.02em",
            marginBottom: 8,
          }}>
            Sign In
          </h1>
          <p style={{ color: "#8888a0", fontSize: "0.87rem" }}>
            Welcome back. Enter your credentials to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit(loginHandler)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
            <TextField
              label="Username"
              required
              id="username"
              type="text"
              message="*Username is required"
              placeholder="your_username"
              register={register}
              errors={errors}
            />
            <TextField
              label="Password"
              required
              id="password"
              type="password"
              message="*Password is required"
              placeholder="••••••••"
              register={register}
              min={6}
              errors={errors}
            />
          </div>

          <button
            disabled={loader}
            type="submit"
            style={{
              width: "100%",
              background: loader ? "#3d3d54" : "linear-gradient(135deg, #6c63ff, #8b73ff)",
              color: "white",
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: "0.95rem",
              padding: "13px",
              borderRadius: 8,
              border: "none",
              cursor: loader ? "not-allowed" : "pointer",
              letterSpacing: "0.02em",
              transition: "opacity 0.2s",
              boxShadow: loader ? "none" : "0 6px 24px rgba(108,99,255,0.3)",
            }}
          >
            {loader ? "Signing in..." : "Sign In →"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 24, color: "#555568", fontSize: "0.85rem" }}>
          No account?{" "}
          <Link to="/register" style={{ color: "#6c63ff", fontWeight: 600, textDecoration: "none" }}>
            Create one →
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
