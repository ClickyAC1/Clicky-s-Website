document.addEventListener("DOMContentLoaded", function () {
  // 1. Load Gorilla Tag Google Font safely
  const fontLink = document.createElement("link");
  fontLink.rel = "stylesheet";
  fontLink.href = "https:" + "https://googleapis.com";
  document.head.appendChild(fontLink);

  // 2. Set Official Logos & Your Social Links safely
  const discordImg = document.getElementById("discord-icon");
  const ytImg = document.getElementById("yt-icon");
  const ttImg = document.getElementById("tt-icon");
  const ytLink = document.getElementById("yt-link");
  const ttLink = document.getElementById("tt-link");

  if (discordImg) discordImg.src = "https:" + "https://simpleicons.org";
  if (ytImg) ytImg.src = "https:" + "https://simpleicons.org";
  if (ttImg) ttImg.src = "https:" + "https://simpleicons.org";
  if (ytLink) ytLink.href = "https:" + "https://youtube.com";
  if (ttLink) ttLink.href = "https:" + "https://tiktok.com";

  // 3. Live UK 12-Hour Clock & Pink Date
  function tick() {
    const now = new Date();
    const clockEl = document.getElementById("uk-clock");
    const dateEl = document.getElementById("today-date");
    if (clockEl) {
      clockEl.textContent = now.toLocaleTimeString("en-GB", {
        timeZone: "Europe/London", hour: "numeric", minute: "2-digit", hour12: true
      }).toUpperCase();
    }
    if (dateEl) {
      dateEl.textContent = now.toLocaleDateString("en-GB", {
        timeZone: "Europe/London", weekday: "short", day: "numeric", month: "short", year: "numeric"
      });
    }
  }
  tick();
  setInterval(tick, 1000);

  // 4. Sidebar Menu Toggle
  const btn = document.getElementById("menu-btn");
  const side = document.getElementById("sidebar");
  if (btn && side) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const open = side.classList.toggle("open");
      btn.classList.toggle("active", open);
    });
    document.addEventListener("click", function (e) {
      if (!side.contains(e.target) && !btn.contains(e.target)) {
        side.classList.remove("open");
        btn.classList.remove("active");
      }
    });
  }

  // 5. Homepage News Box (for index.html)
  const newsEl = document.getElementById("news-content");
  if (newsEl) {
    const latestNews = "";
    newsEl.textContent = latestNews.trim() || "No news available at the moment";
    if (!latestNews.trim()) newsEl.classList.add("no-news");
  }

  // 6. Discord @clickyac Popup & Copy to Clipboard
  const discordBtn = document.getElementById("discord-btn");
  const discordBox = document.getElementById("discord-box");
  const copyStatus = document.getElementById("copy-status");
  if (discordBtn && discordBox) {
    discordBtn.addEventListener("click", function () {
      discordBox.classList.add("show");
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText("@clickyac").then(function () {
          if (copyStatus) copyStatus.textContent = "Copied @clickyac to clipboard!";
        }).catch(function () {
          fallbackCopy("@clickyac");
        });
      } else {
        fallbackCopy("@clickyac");
      }
    });
  }

  function fallbackCopy(text) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.focus();
    temp.select();
    try {
      document.execCommand("copy");
      if (copyStatus) copyStatus.textContent = "Copied @clickyac to clipboard!";
    } catch (err) {
      if (copyStatus) copyStatus.textContent = "Copy manually: @clickyac";
    }
    document.body.removeChild(temp);
  }
});
