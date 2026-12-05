import React, { useEffect, useMemo, useState } from 'react';
import Graph from './Graph';
import { useStoreContext } from '../../contextApi/ContextApi';
import { useFetchMyShortUrls, useFetchTotalClicks } from '../../hooks/useQuery';
import ShortenPopUp from './ShortenPopUp';
import { FaLink, FaPlus, FaSearch } from 'react-icons/fa';
import ShortenUrlList from './ShortenUrlList';
import { useNavigate } from 'react-router-dom';
import Loader from '../Loader';
import { motion } from 'framer-motion';

const DashboardLayout = () => {
  const { token } = useStoreContext();
  const navigate = useNavigate();
  const [shortenPopUp, setShortenPopUp] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const { isLoading, data: myShortenUrls, refetch } = useFetchMyShortUrls(token, onError);
  const { isLoading: loader, data: totalClicks } = useFetchTotalClicks(token, onError);

  function onError() { navigate("/error"); }

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 200);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredAndSortedUrls = useMemo(() => {
    if (!myShortenUrls) return [];
    const term = debouncedSearch.toLowerCase().trim();
    const filtered = myShortenUrls.filter((item) =>
      item.originalUrl?.toLowerCase().includes(term) || item.shortUrl?.toLowerCase().includes(term)
    );
    return [...filtered].sort((a, b) => {
      if (sortBy === "oldest") return new Date(a.createdDate) - new Date(b.createdDate);
      if (sortBy === "most-clicks") return b.clickCount - a.clickCount;
      if (sortBy === "least-clicks") return a.clickCount - b.clickCount;
      return new Date(b.createdDate) - new Date(a.createdDate);
    });
  }, [myShortenUrls, debouncedSearch, sortBy]);

  return (
    <div style={{ background: "#0a0a0f", minHeight: "calc(100vh - 64px)" }}>
      {loader ? (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 64px)" }}>
          <Loader />
        </div>
      ) : (
        <div className="lg:px-14 sm:px-8 px-4" style={{ paddingTop: 48, paddingBottom: 64 }}>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 36, flexWrap: "wrap", gap: 16 }}
          >
            <div>
              <span style={{
                fontFamily: "Space Mono, monospace",
                fontSize: "0.65rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#6c63ff",
                display: "block",
                marginBottom: 8,
              }}>
                // Dashboard
              </span>
              <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.9rem", color: "#e8e8f0", letterSpacing: "-0.02em" }}>
                Your Links
              </h1>
            </div>

            <button
              onClick={() => setShortenPopUp(true)}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "linear-gradient(135deg, #6c63ff, #8b73ff)",
                color: "white",
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
                fontSize: "0.88rem",
                padding: "11px 22px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                boxShadow: "0 6px 20px rgba(108,99,255,0.3)",
                transition: "transform 0.15s",
                letterSpacing: "0.02em",
              }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-1px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <FaPlus size={12} />
              New Short URL
            </button>
          </motion.div>

          {/* Analytics chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              background: "#111118",
              border: "1px solid #2e2e3d",
              borderRadius: 14,
              padding: "28px 24px",
              marginBottom: 28,
              position: "relative",
              minHeight: 320,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
              <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", color: "#e8e8f0" }}>
                Click Analytics
              </h2>
              <span style={{
                fontFamily: "Space Mono, monospace", fontSize: "0.65rem",
                letterSpacing: "0.1em", color: "#555568",
                background: "#1e1e28", border: "1px solid #2e2e3d",
                padding: "3px 10px", borderRadius: 4,
              }}>
                All time
              </span>
            </div>

            {totalClicks.length === 0 && (
              <div style={{
                position: "absolute", inset: 0,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                gap: 8,
              }}>
                <div style={{ fontSize: "2.5rem", opacity: 0.3 }}>📈</div>
                <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, color: "#8888a0", fontSize: "1rem" }}>
                  No data yet
                </p>
                <p style={{ color: "#555568", fontSize: "0.82rem" }}>
                  Share a short link to see click data
                </p>
              </div>
            )}

            <div style={{ height: 260 }}>
              <Graph graphData={totalClicks} />
            </div>
          </motion.div>

          {/* Links list */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {!isLoading && myShortenUrls.length === 0 ? (
              <div style={{
                background: "#111118",
                border: "1px solid #2e2e3d",
                borderRadius: 14,
                padding: "60px 24px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                textAlign: "center",
              }}>
                <div style={{
                  width: 56, height: 56,
                  background: "#1e1e28",
                  border: "1px solid #3d3d54",
                  borderRadius: 12,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <FaLink style={{ color: "#6c63ff", fontSize: "1.2rem" }} />
                </div>
                <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, color: "#e8e8f0", fontSize: "1rem" }}>
                  No links yet
                </p>
                <p style={{ color: "#555568", fontSize: "0.85rem" }}>
                  Create your first short URL to get started
                </p>
                <button
                  onClick={() => setShortenPopUp(true)}
                  style={{
                    marginTop: 8,
                    background: "transparent",
                    color: "#6c63ff",
                    fontFamily: "Syne, sans-serif",
                    fontWeight: 600,
                    fontSize: "0.87rem",
                    padding: "8px 20px",
                    borderRadius: 7,
                    border: "1px solid rgba(108,99,255,0.3)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  Create Short URL →
                </button>
              </div>
            ) : (
              <>
                <div
                  style={{
                    background: "#111118",
                    border: "1px solid #2e2e3d",
                    borderRadius: 10,
                    padding: "14px 18px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 14,
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 220 }}>
                    <FaSearch style={{ color: "#555568", fontSize: "0.82rem" }} />
                    <input
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search links..."
                      style={{
                        width: "100%",
                        background: "transparent",
                        border: "none",
                        outline: "none",
                        color: "#e8e8f0",
                        fontFamily: "DM Sans, sans-serif",
                        fontSize: "0.9rem",
                      }}
                    />
                  </div>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{
                      background: "#1e1e28",
                      border: "1px solid #2e2e3d",
                      borderRadius: 8,
                      color: "#e8e8f0",
                      padding: "8px 12px",
                      fontFamily: "Space Mono, monospace",
                      fontSize: "0.72rem",
                      textTransform: "uppercase",
                    }}
                  >
                    <option value="newest">Newest</option>
                    <option value="oldest">Oldest</option>
                    <option value="most-clicks">Most Clicks</option>
                    <option value="least-clicks">Least Clicks</option>
                  </select>
                </div>
                <div style={{ marginTop: 14, marginBottom: 2 }}>
                  <span
                    style={{
                      fontFamily: "Space Mono, monospace",
                      fontSize: "0.7rem",
                      letterSpacing: "0.09em",
                      textTransform: "uppercase",
                      color: "#8888a0",
                    }}
                  >
                    {`// ${filteredAndSortedUrls.length} links`}
                  </span>
                </div>
                {filteredAndSortedUrls.length === 0 ? (
                  <div style={{
                    background: "#111118",
                    border: "1px solid #2e2e3d",
                    borderRadius: 12,
                    padding: "52px 24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 10,
                    textAlign: "center",
                    marginTop: 14,
                  }}>
                    <div style={{ fontSize: "2.1rem", opacity: 0.3 }}>🔎</div>
                    <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, color: "#e8e8f0", fontSize: "1rem" }}>
                      No links match your search
                    </p>
                  </div>
                ) : (
                  <ShortenUrlList data={filteredAndSortedUrls} />
                )}
              </>
            )}
          </motion.div>
        </div>
      )}

      <ShortenPopUp refetch={refetch} open={shortenPopUp} setOpen={setShortenPopUp} />
    </div>
  );
};

export default DashboardLayout;
