import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import TextField from './TextField';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { username: "", email: "", password: "" },
    mode: "onTouched",
  });

  const registerHandler = async (data) => {
    setLoader(true);
    try {
      await api.post("/api/auth/register", data);
      reset();
      navigate("/login");
      toast.success("Account created! Please sign in.");
    } catch (error) {
      toast.error("Registration failed. Try again.");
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
      <div style={{
        position: "absolute", top: "15%", left: "50%", transform: "translateX(-50%)",
        width: 600, height: 320,
        background: "radial-gradient(ellipse, rgba(255,107,107,0.08) 0%, transparent 70%)",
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
        <div style={{
          position: "absolute", top: 0, left: 32, right: 32, height: 1,
          background: "linear-gradient(90deg, transparent, #ff6b6b, transparent)",
        }} />

        <div style={{ marginBottom: 32 }}>
          <span style={{
            fontFamily: "Space Mono, monospace",
            fontSize: "0.65rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#ff6b6b",
            display: "block",
            marginBottom: 10,
          }}>
            // new account
          </span>
          <h1 style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 800,
            fontSize: "1.8rem",
            color: "#e8e8f0",
            letterSpacing: "-0.02em",
            marginBottom: 8,
          }}>
            Get Started
          </h1>
          <p style={{ color: "#8888a0", fontSize: "0.87rem" }}>
            Create your free account and start shrinking links today.
          </p>
        </div>

        <form onSubmit={handleSubmit(registerHandler)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
            <TextField label="Username" required id="username" type="text"
              message="*Username is required" placeholder="choose_a_username"
              register={register} errors={errors} />
            <TextField label="Email" required id="email" type="email"
              message="*Email is required" placeholder="you@example.com"
              register={register} errors={errors} />
            <TextField label="Password" required id="password" type="password"
              message="*Password is required" placeholder="min. 6 characters"
              register={register} min={6} errors={errors} />
          </div>

          <button
            disabled={loader}
            type="submit"
            style={{
              width: "100%",
              background: loader ? "#3d3d54" : "linear-gradient(135deg, #ff6b6b, #ff8f8f)",
              color: "white",
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: "0.95rem",
              padding: "13px",
              borderRadius: 8,
              border: "none",
              cursor: loader ? "not-allowed" : "pointer",
              letterSpacing: "0.02em",
              boxShadow: loader ? "none" : "0 6px 24px rgba(255,107,107,0.25)",
              transition: "opacity 0.2s",
            }}
          >
            {loader ? "Creating account..." : "Create Account →"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 24, color: "#555568", fontSize: "0.85rem" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#6c63ff", fontWeight: 600, textDecoration: "none" }}>
            Sign in →
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
