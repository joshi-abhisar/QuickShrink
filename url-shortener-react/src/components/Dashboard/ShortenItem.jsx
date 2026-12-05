import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import CopyToClipboard from 'react-copy-to-clipboard';
import { FaExternalLinkAlt, FaRegCalendarAlt } from 'react-icons/fa';
import { IoCopy } from 'react-icons/io5';
import { LiaCheckSolid } from 'react-icons/lia';
import { MdAnalytics, MdOutlineAdsClick, MdQrCode2 } from 'react-icons/md';
import api from '../../api/api';
import { Link, useNavigate } from 'react-router-dom';
import { useStoreContext } from '../../contextApi/ContextApi';
import { Hourglass } from 'react-loader-spinner';
import Graph from './Graph';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import toast from 'react-hot-toast';

const ShortenItem = ({ originalUrl, shortUrl, clickCount, createdDate, expiresAt }) => {
  const { token } = useStoreContext();
  const navigate = useNavigate();
  const [isCopied, setIsCopied] = useState(false);
  const [analyticToggle, setAnalyticToggle] = useState(false);
  const [loader, setLoader] = useState(false);
  const [selectedUrl, setSelectedUrl] = useState("");
  const [analyticsData, setAnalyticsData] = useState([]);
  const [qrToggle, setQrToggle] = useState(false);

  const subDomain = import.meta.env.VITE_REACT_FRONT_END_URL.replace(/^https?:\/\//, "");
  const fullShortUrl = `${import.meta.env.VITE_REACT_FRONT_END_URL + "/s/" + shortUrl}`;
  const qrCodeId = `qr-code-svg-${shortUrl}`;
  const isExpired = expiresAt ? dayjs(expiresAt).isBefore(dayjs()) : false;

  const analyticsHandler = (shortUrl) => {
    if (!analyticToggle) setSelectedUrl(shortUrl);
    setQrToggle(false);
    setAnalyticToggle(!analyticToggle);
  };
  const qrToggleHandler = () => {
    setAnalyticToggle(false);
    setQrToggle((prev) => !prev);
  };
  const downloadQrPng = () => {
    const svg = document.getElementById(qrCodeId);
    if (!svg) {
      toast.error("Unable to render QR code");
      return;
    }
    const serializer = new XMLSerializer();
    const svgBlob = new Blob([serializer.serializeToString(svg)], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 180;
      canvas.height = 180;
      const context = canvas.getContext("2d");
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, 180, 180);
      context.drawImage(image, 0, 0, 180, 180);
      const pngUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = pngUrl;
      link.download = `${shortUrl}-qr.png`;
      link.click();
      URL.revokeObjectURL(url);
      toast.success("QR downloaded");
    };
    image.src = url;
  };

  const fetchMyShortUrl = async () => {
    setLoader(true);
    try {
      const { data } = await api.get(
        `/api/urls/analytics/${selectedUrl}?startDate=2024-12-01T00:00:00&endDate=2025-12-31T23:59:59`,
        { headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: "Bearer " + token } }
      );
      setAnalyticsData(data);
      setSelectedUrl("");
    } catch (error) {
      navigate("/error");
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    if (selectedUrl) fetchMyShortUrl();
  }, [selectedUrl]);

  return (
    <div style={{
      background: "#111118",
      border: "1px solid #2e2e3d",
      borderRadius: 12,
      overflow: "hidden",
      marginBottom: 12,
      transition: "border-color 0.2s",
    }}
    onMouseEnter={e => e.currentTarget.style.borderColor = "#3d3d54"}
    onMouseLeave={e => e.currentTarget.style.borderColor = "#2e2e3d"}
    >
      <div style={{ padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
        {/* Left info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Short URL */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <Link
              target="_blank"
              to={import.meta.env.VITE_REACT_FRONT_END_URL + "/s/" + shortUrl}
              style={{
                fontFamily: "Space Mono, monospace",
                fontWeight: 700,
                fontSize: "0.9rem",
                color: "#8b82ff",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => e.target.style.color = "#6c63ff"}
              onMouseLeave={e => e.target.style.color = "#8b82ff"}
            >
              {subDomain + "/s/" + shortUrl}
            </Link>
            <FaExternalLinkAlt style={{ color: "#3d3d54", fontSize: "0.7rem" }} />
          </div>

          {/* Original URL */}
          <p style={{
            color: "#555568",
            fontSize: "0.82rem",
            fontFamily: "DM Sans, sans-serif",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: "100%",
            marginBottom: 14,
          }}>
            {originalUrl}
          </p>

          {/* Meta */}
          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#00d9a0" }}>
              <MdOutlineAdsClick />
              <span style={{ fontFamily: "Space Mono, monospace", fontSize: "0.8rem", fontWeight: 700 }}>
                {clickCount}
              </span>
              <span style={{ color: "#555568", fontSize: "0.78rem" }}>
                {clickCount === 1 ? "click" : "clicks"}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#555568" }}>
              <FaRegCalendarAlt style={{ fontSize: "0.78rem" }} />
              <span style={{ fontFamily: "Space Mono, monospace", fontSize: "0.75rem" }}>
                {dayjs(createdDate).format("MMM DD, YYYY")}
              </span>
              <span style={{
                fontFamily: "Space Mono, monospace",
                fontSize: "0.65rem",
                textTransform: "uppercase",
                padding: "2px 8px",
                borderRadius: 999,
                border: `1px solid ${isExpired ? "rgba(255,107,107,0.35)" : "rgba(0,217,160,0.35)"}`,
                background: isExpired ? "rgba(255,107,107,0.12)" : "rgba(0,217,160,0.12)",
                color: isExpired ? "#ff6b6b" : "#00d9a0",
              }}>
                {isExpired ? "Expired" : "Active"}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <CopyToClipboard
            onCopy={() => { setIsCopied(true); setTimeout(() => setIsCopied(false), 2000); }}
            text={fullShortUrl}
          >
            <button style={{
              display: "flex", alignItems: "center", gap: 6,
              background: isCopied ? "rgba(0,217,160,0.1)" : "#1e1e28",
              color: isCopied ? "#00d9a0" : "#e8e8f0",
              border: `1px solid ${isCopied ? "rgba(0,217,160,0.3)" : "#3d3d54"}`,
              padding: "8px 16px",
              borderRadius: 7,
              cursor: "pointer",
              fontFamily: "Syne, sans-serif",
              fontWeight: 600,
              fontSize: "0.82rem",
              transition: "all 0.2s",
            }}>
              {isCopied ? <LiaCheckSolid /> : <IoCopy />}
              {isCopied ? "Copied!" : "Copy"}
            </button>
          </CopyToClipboard>
          <button
            onClick={qrToggleHandler}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              background: qrToggle ? "rgba(108,99,255,0.12)" : "#1e1e28",
              color: qrToggle ? "#6c63ff" : "#8888a0",
              border: `1px solid ${qrToggle ? "rgba(108,99,255,0.3)" : "#3d3d54"}`,
              padding: "8px 16px",
              borderRadius: 7,
              cursor: "pointer",
              fontFamily: "Syne, sans-serif",
              fontWeight: 600,
              fontSize: "0.82rem",
              transition: "all 0.2s",
            }}
          >
            <MdQrCode2 />
            QR Code
          </button>

          <button
            onClick={() => analyticsHandler(shortUrl)}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              background: analyticToggle ? "rgba(108,99,255,0.12)" : "#1e1e28",
              color: analyticToggle ? "#6c63ff" : "#8888a0",
              border: `1px solid ${analyticToggle ? "rgba(108,99,255,0.3)" : "#3d3d54"}`,
              padding: "8px 16px",
              borderRadius: 7,
              cursor: "pointer",
              fontFamily: "Syne, sans-serif",
              fontWeight: 600,
              fontSize: "0.82rem",
              transition: "all 0.2s",
            }}
          >
            <MdAnalytics />
            Analytics
          </button>
        </div>
      </div>

      {qrToggle && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            borderTop: "1px solid #2e2e3d",
            background: "#111118",
            borderRadius: 12,
            padding: "20px 24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div style={{ background: "#fff", borderRadius: 10, padding: 10 }}>
            <QRCodeSVG id={qrCodeId} value={fullShortUrl} size={180} bgColor="#ffffff" fgColor="#000000" />
          </div>
          <button
            onClick={downloadQrPng}
            style={{
              background: "#1e1e28",
              color: "#e8e8f0",
              border: "1px solid #3d3d54",
              borderRadius: 8,
              padding: "8px 16px",
              cursor: "pointer",
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: "0.82rem",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#6c63ff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#3d3d54";
            }}
          >
            Download PNG
          </button>
        </motion.div>
      )}

      {/* Analytics panel */}
      {analyticToggle && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
          borderTop: "1px solid #2e2e3d",
          background: "#0d0d14",
          padding: "20px 24px",
          minHeight: 280,
          position: "relative",
        }}>
          {loader ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 240, gap: 10 }}>
              <Hourglass visible height="42" width="42" colors={['#6c63ff', '#3d3d54']} />
              <p style={{ color: "#555568", fontFamily: "Space Mono, monospace", fontSize: "0.72rem" }}>Loading...</p>
            </div>
          ) : analyticsData.length === 0 ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 240, gap: 8, textAlign: "center" }}>
              <div style={{ fontSize: "2rem", opacity: 0.3 }}>📊</div>
              <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, color: "#8888a0" }}>No data for this period</p>
              <p style={{ color: "#555568", fontSize: "0.82rem" }}>Share your link to start tracking</p>
            </div>
          ) : (
            <div style={{ height: 240 }}>
              <Graph graphData={analyticsData} />
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default ShortenItem;
