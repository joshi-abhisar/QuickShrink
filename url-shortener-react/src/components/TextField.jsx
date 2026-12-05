import React from 'react';

const TextField = ({ label, id, type, placeholder, register, errors, message, required, min }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label htmlFor={id} style={{
        fontFamily: "Space Mono, monospace",
        fontSize: "0.68rem",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "#8888a0",
      }}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        {...register(id, {
          required: required ? message : false,
          minLength: min ? { value: min, message: `*Minimum ${min} characters` } : undefined,
        })}
        style={{
          padding: "11px 14px",
          fontSize: "0.9rem",
          borderRadius: 8,
        }}
      />
      {errors[id] && (
        <span style={{
          color: "#ff6b6b",
          fontSize: "0.75rem",
          fontFamily: "Space Mono, monospace",
        }}>
          {errors[id].message}
        </span>
      )}
    </div>
  );
};

export default TextField;
