import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
  Filler,
} from "chart.js";

ChartJS.register(BarElement, Tooltip, CategoryScale, LinearScale, Legend, Filler);

const Graph = ({ graphData }) => {
  const labels = graphData?.map((item) => `${item.clickDate}`);
  const counts = graphData?.map((item) => item.count);

  const data = {
    labels: graphData.length > 0 ? labels : ["", "", "", "", "", "", "", "", "", "", "", ""],
    datasets: [
      {
        label: "Clicks",
        data: graphData.length > 0 ? counts : [1, 3, 2, 5, 4, 7, 6, 5, 3, 4, 2, 1],
        backgroundColor: graphData.length > 0
          ? "rgba(108, 99, 255, 0.8)"
          : "rgba(108, 99, 255, 0.08)",
        borderColor: "transparent",
        borderRadius: 6,
        borderSkipped: false,
        barThickness: 18,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        display: true,
        labels: {
          color: "#8888a0",
          font: { family: "Space Mono, monospace", size: 10 },
          boxWidth: 10,
        },
      },
      tooltip: {
        backgroundColor: "#1e1e28",
        borderColor: "#3d3d54",
        borderWidth: 1,
        titleColor: "#e8e8f0",
        bodyColor: "#8888a0",
        titleFont: { family: "Space Mono, monospace", size: 11 },
        bodyFont: { family: "DM Sans, sans-serif", size: 12 },
        padding: 10,
        cornerRadius: 8,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "#2e2e3d", drawBorder: false },
        ticks: {
          color: "#555568",
          font: { family: "Space Mono, monospace", size: 10 },
          callback: (v) => Number.isInteger(v) ? v : "",
        },
        title: {
          display: false,
        },
        border: { color: "transparent" },
      },
      x: {
        grid: { color: "transparent" },
        ticks: {
          color: "#555568",
          font: { family: "Space Mono, monospace", size: 9 },
          maxRotation: 30,
        },
        title: { display: false },
        border: { color: "#2e2e3d" },
      },
    },
  };

  return <Bar data={data} options={options} style={{ width: "100%", height: "100%" }} />;
};

export default Graph;
