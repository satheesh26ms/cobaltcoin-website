const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const ctx = document.getElementById("priceChart").getContext("2d");

new Chart(ctx, {
  type: "line",
  data: {
    labels: ["Now", "2025", "2026"],
    datasets: [
      {
        label: "CaboltCoin Vision Price ($)",
        data: [0.001, 0.15, 1],
        borderColor: "#00ffd5",
        backgroundColor: "rgba(0,255,213,0.15)",
        tension: 0.45,
        fill: true,
        pointRadius: 6,
        pointBackgroundColor: "#00ffd5",
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `$${context.raw}`;
          },
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#aaa" },
        grid: { display: false },
      },
      y: {
        ticks: {
          color: "#aaa",
          callback: function (value) {
            return `$${value}`;
          },
        },
        grid: {
          color: "rgba(255,255,255,0.05)",
        },
      },
    },
  },
});
