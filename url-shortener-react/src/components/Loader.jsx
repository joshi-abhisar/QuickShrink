import React from 'react';

const Loader = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 40 }}>
      <div style={{
        width: 40, height: 40,
        border: "2px solid #2e2e3d",
        borderTop: "2px solid #6c63ff",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
      }} />
      <span style={{ fontFamily: "Space Mono, monospace", fontSize: "0.7rem", letterSpacing: "0.1em", color: "#555568" }}>
        Loading...
      </span>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default Loader;
