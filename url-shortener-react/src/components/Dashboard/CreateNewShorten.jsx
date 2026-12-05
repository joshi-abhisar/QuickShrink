import React, { useState } from 'react';
import { useStoreContext } from '../../contextApi/ContextApi';
import { useForm } from 'react-hook-form';
import TextField from '../TextField';
import { RxCross2 } from 'react-icons/rx';
import api from '../../api/api';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const CreateNewShorten = ({ setOpen, refetch }) => {
  const { token } = useStoreContext();
  const [loading, setLoading] = useState(false);
  const aliasPattern = /^[a-zA-Z0-9-]{3,30}$/;

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { originalUrl: "", customAlias: "", expiresAt: "" },
    mode: "onTouched",
  });

  const createShortUrlHandler = async (data) => {
    setLoading(true);
    const payload = {
      originalUrl: data.originalUrl,
      customAlias: data.customAlias?.trim() || "",
      expiresAt: data.expiresAt || "",
    };
    try {
      const { data: res } = await api.post("/api/urls/shorten", payload, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: "Bearer " + token,
        },
      });
      const shortenUrl = `${import.meta.env.VITE_REACT_FRONT_END_URL + "/s/" + res.shortUrl}`;
      navigator.clipboard.writeText(shortenUrl).then(() => {
        toast.success("Short URL copied to clipboard!", { position: "bottom-center", duration: 3000 });
      });
      await refetch();
      reset();
      setOpen(false);
    } catch (error) {
      if (error?.response?.status === 409) {
        toast.error("Alias already taken — try another");
      } else {
        toast.error("Failed to create short URL.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      style={{
        background: "#111118",
        border: "1px solid #3d3d54",
        borderRadius: 16,
        padding: "36px 32px",
        width: "100%",
        maxWidth: 440,
        position: "relative",
        boxShadow: "0 24px 80px rgba(0,0,0,0.6), 0 0 40px rgba(108,99,255,0.08)",
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: "absolute", top: 0, left: 32, right: 32, height: 1,
        background: "linear-gradient(90deg, transparent, #6c63ff, transparent)",
      }} />

      {/* Close */}
      {!loading && (
        <button
          onClick={() => setOpen(false)}
          style={{
            position: "absolute", top: 14, right: 14,
            width: 30, height: 30,
            background: "#1e1e28",
            border: "1px solid #2e2e3d",
            borderRadius: 6,
            cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#8888a0",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "#ff6b6b"; e.currentTarget.style.color = "#ff6b6b"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "#2e2e3d"; e.currentTarget.style.color = "#8888a0"; }}
        >
          <RxCross2 size={14} />
        </button>
      )}

      <div style={{ marginBottom: 24 }}>
        <span style={{
          fontFamily: "Space Mono, monospace",
          fontSize: "0.65rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#6c63ff",
          display: "block",
          marginBottom: 10,
        }}>
          // new link
        </span>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.4rem", color: "#e8e8f0", letterSpacing: "-0.02em" }}>
          Shrink a URL
        </h2>
        <p style={{ color: "#8888a0", fontSize: "0.84rem", marginTop: 6 }}>
          Paste your long URL and we'll create a clean short link.
        </p>
      </div>

      <form onSubmit={handleSubmit(createShortUrlHandler)}>
        <div style={{ marginBottom: 20 }}>
          <TextField
            label="Original URL"
            required
            id="originalUrl"
            placeholder="https://your-very-long-url.com/path/to/something"
            type="url"
            message="URL is required"
            register={register}
            errors={errors}
          />
        </div>
        <div style={{ marginBottom: 20, display: "flex", flexDirection: "column", gap: 6 }}>
          <label
            htmlFor="customAlias"
            style={{
              fontFamily: "Space Mono, monospace",
              fontSize: "0.68rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#8888a0",
            }}
          >
            Custom Alias
          </label>
          <input
            id="customAlias"
            type="text"
            placeholder="e.g. my-launch"
            {...register("customAlias", {
              validate: (value) => !value || aliasPattern.test(value) || "Use 3-30 letters, numbers, or hyphens",
            })}
            style={{
              padding: "11px 14px",
              fontSize: "0.9rem",
              borderRadius: 8,
              background: "#1e1e28",
              border: "1px solid #2e2e3d",
              color: "#e8e8f0",
              outline: "none",
            }}
          />
          {errors.customAlias && (
            <span style={{ color: "#ff6b6b", fontSize: "0.75rem", fontFamily: "Space Mono, monospace" }}>
              {errors.customAlias.message}
            </span>
          )}
        </div>
        <div style={{ marginBottom: 24, display: "flex", flexDirection: "column", gap: 6 }}>
          <label
            htmlFor="expiresAt"
            style={{
              fontFamily: "Space Mono, monospace",
              fontSize: "0.68rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#8888a0",
            }}
          >
            Expires At
          </label>
          <input
            id="expiresAt"
            type="datetime-local"
            {...register("expiresAt")}
            style={{
              padding: "11px 14px",
              fontSize: "0.9rem",
              borderRadius: 8,
              background: "#1e1e28",
              border: "1px solid #2e2e3d",
              color: "#e8e8f0",
              outline: "none",
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            background: loading ? "#3d3d54" : "linear-gradient(135deg, #6c63ff, #8b73ff)",
            color: "white",
            fontFamily: "Syne, sans-serif",
            fontWeight: 700,
            fontSize: "0.92rem",
            padding: "12px",
            borderRadius: 8,
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
            letterSpacing: "0.02em",
            boxShadow: loading ? "none" : "0 6px 24px rgba(108,99,255,0.3)",
            transition: "all 0.2s",
          }}
        >
          {loading ? "Creating..." : "Create Short URL →"}
        </button>
      </form>
    </motion.div>
  );
};

export default CreateNewShorten;
