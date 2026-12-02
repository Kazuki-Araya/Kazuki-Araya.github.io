function detectDeviceType() {
  const t = navigator.userAgent || navigator.vendor || window.opera || "";
  return /Mobi|Android|iPhone|iPad|iPod|Tablet|webOS|BlackBerry|Opera Mini/i.test(t) || window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768 ? "mobile" : "desktop"
}
const DESKTOP_CONFIG = {
    musicPlayer: {
      enabled: !0,
      defaultVolume: 50,
      playlist: [{
        title: "Nuts",
        artist: "Lil Peep",
        url: "assets/audio/Lil Peep - nuts.mp3",
        cover: "assets/images/nuts.webp"
      }, {
        title: "Linh đình",
        artist: "Xuanpac",
        url: "assets/audio/Linh đình - Xuanpac.mp3",
        cover: "assets/images/linhdinh.webp"
      }, {
        title: "Tâm sự",
        artist: "Solmee",
        url: "assets/audio/Tâm sự - Solmee.mp3",
        cover: "assets/images/tamsu.webp"
      }]
    },
    visitor: {
      enabled: !0,
      counterName: "kazuki-araya",
      api: "https://api.countapi.xyz/hit",
      useLocalStorage: !0
    },
    ui: {
      animationsEnabled: !0,
      reduceMotion: !1,
      defaultTheme: "dark",
      autoTheme: !0,
      widgets: {
        musicPlayer: !0,
        visitorCounter: !0
      },
      colors: {
        primary: "#d99aad",
        secondary: "#c77b94",
        accent: "#e0c9a6",
        background: "#161012",
        text: "#f7e6ea"
      }
    },
    performance: {
      lazyLoadImages: !0,
      enableCSSContainment: !0,
      enableGPUAcceleration: !0,
      preloadCriticalResources: !0,
      adaptToSlowNetwork: !1,
      minImageQuality: .85,
      clearCacheOnUnload: !0,
      memoryWarningThreshold: .9
    },
    responsive: {
      breakpoints: {
        mobile: 360,
        tablet: 480,
        tabletLarge: 768,
        desktop: 1024,
        desktopLarge: 1440
      },
      touchOptimization: !1,
      minTouchSize: 44
    },
    debug: {
      enabled: !1,
      logLevel: "info",
      logPerformance: !1,
      logApiCalls: !1
    }
  },
  MOBILE_CONFIG = {
    musicPlayer: {
      enabled: !0,
      defaultVolume: 50,
      playlist: [{
        title: "Nuts",
        artist: "Lil Peep",
        url: "assets/audio/Lil Peep - nuts.mp3",
        cover: "assets/images/nuts.webp"
      }, {
        title: "Linh đình",
        artist: "Xuanpac",
        url: "assets/audio/Linh đình - Xuanpac.mp3",
        cover: "assets/images/linhdinh.webp"
      }, {
        title: "Tâm sự",
        artist: "Solmee",
        url: "assets/audio/Tâm sự - Solmee.mp3",
        cover: "assets/images/tamsu.webp"
      }]
    },
    visitor: {
      enabled: !0,
      counterName: "kazuki-araya",
      api: "https://api.countapi.xyz/hit",
      useLocalStorage: !0
    },
    ui: {
      animationsEnabled: !0,
      reduceMotion: !0,
      defaultTheme: "dark",
      autoTheme: !0,
      widgets: {
        musicPlayer: !0,
        visitorCounter: !0
      },
      colors: {
        primary: "#d99aad",
        secondary: "#c77b94",
        accent: "#e0c9a6",
        background: "#161012",
        text: "#f7e6ea"
      }
    },
    performance: {
      lazyLoadImages: !0,
      enableCSSContainment: !0,
      enableGPUAcceleration: !1,
      preloadCriticalResources: !1,
      adaptToSlowNetwork: !0,
      minImageQuality: .65,
      clearCacheOnUnload: !0,
      memoryWarningThreshold: .8
    },
    responsive: {
      breakpoints: {
        mobile: 360,
        tablet: 480,
        tabletLarge: 768,
        desktop: 1024,
        desktopLarge: 1440
      },
      touchOptimization: !0,
      minTouchSize: 48
    },
    debug: {
      enabled: !1,
      logLevel: "info",
      logPerformance: !1,
      logApiCalls: !1
    }
  };
window.KAZUKI_CONFIG = "mobile" === detectDeviceType() ? MOBILE_CONFIG : DESKTOP_CONFIG, window.DEVICE_TYPE = detectDeviceType(), window.getConfig = function(t) {
    const e = t.split(".");
    let n = window.KAZUKI_CONFIG;
    for (let t of e) {
      if (!n || "object" != typeof n) return;
      n = n[t]
    }
    return n
  }, window.setConfig = function(t, e) {
    const n = t.split("."),
      i = n.pop();
    let o = window.KAZUKI_CONFIG;
    for (let t of n) o[t] || (o[t] = {}), o = o[t];
    o[i] = e
  }, window.kazukiLog = function(t, e = "info") {
    if (!window.KAZUKI_CONFIG.debug.enabled) return;
    const n = window.KAZUKI_CONFIG.debug.logLevel,
      i = {
        debug: 0,
        info: 1,
        warn: 2,
        error: 3
      };
    if (i[e] >= i[n]) {
      e.toUpperCase()
    }
  },
  function() {
    const t = "high",
      e = "medium",
      n = "low",
      i = {
        high: "✨ Full quality",
        medium: "🔸 Balanced",
        low: "🔹 Lite mode"
      };

    function o() {
      try {
        const t = navigator.userAgent || "",
          e = /Mobi|Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i.test(t),
          n = window.matchMedia && window.matchMedia("(pointer: coarse)").matches,
          i = window.screen && Math.max(window.screen.width, window.screen.height) < 800;
        return e || n || i
      } catch {
        return !1
      }
    }
    window.EFFECTS_QUALITY = t;
    const a = {
      high: {
        sakuraPetals: 18,
        sakuraShadow: !0,
        sakuraFPS: 24,
        electricPoints: 240,
        electricShadow: !0,
        electricFPS: 45,
        fireworksParticles: 20,
        fireworksTrail: !0,
        fireworksFPS: 45,
        enableVideo: !0,
        parallax: !0,
        canvasScale: 1
      },
      medium: {
        sakuraPetals: 10,
        sakuraShadow: !1,
        sakuraFPS: 18,
        electricPoints: 120,
        electricShadow: !1,
        electricFPS: 30,
        fireworksParticles: 12,
        fireworksTrail: !1,
        fireworksFPS: 30,
        enableVideo: !1,
        parallax: !1,
        canvasScale: .75
      },
      low: {
        sakuraPetals: 6,
        sakuraShadow: !1,
        sakuraFPS: 12,
        electricPoints: 60,
        electricShadow: !1,
        electricFPS: 20,
        fireworksParticles: 6,
        fireworksTrail: !1,
        fireworksFPS: 20,
        enableVideo: !1,
        parallax: !1,
        canvasScale: .6
      }
    };
    window.getEffectProps = function(e) {
      const n = window.EFFECTS_QUALITY || t,
        i = a[n] || a.high,
        o = {
          sakura: ["sakuraPetals", "sakuraShadow", "sakuraFPS"],
          electric: ["electricPoints", "electricShadow", "electricFPS"],
          fireworks: ["fireworksParticles", "fireworksTrail", "fireworksFPS"]
        } [e];
      return o ? {
        [o[0]]: i[o[0]],
        [o[1]]: i[o[1]],
        [o[2]]: i[o[2]]
      } : {}
    }, window.getQualityProp = function(e) {
      const n = window.EFFECTS_QUALITY || t;
      return (a[n] || a.high)[e]
    }, window.createFPSLimiter = function(t) {
      if (t >= 55) return null;
      const e = 1e3 / t;
      let n = 0;
      return function(t, i) {
        i - n >= e && (n = i, t(i))
      }
    }, window.initPerformance = function() {
      var a = document.getElementById("quality-toggle-btn");
      a && a.remove();
      const r = function() {
        if (!o()) return t;
        try {
          const t = localStorage.getItem("araya-quality");
          if (t && i[t]) return t
        } catch {}
        try {
          if ("on" === localStorage.getItem("araya-effects-enabled")) return e
        } catch {}
        const a = navigator.hardwareConcurrency || 4;
        let r = 8;
        try {
          void 0 !== navigator.deviceMemory && (r = navigator.deviceMemory)
        } catch {}
        let s = !1;
        try {
          const t = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
          if (t) {
            const e = (t.effectiveType || "").toLowerCase();
            ["slow-2g", "2g", "3g"].includes(e) && (s = !0), void 0 !== t.downlink && t.downlink < 1.5 && (s = !0)
          }
        } catch {}
        let c = 0;
        return a >= 8 ? c += 3 : a >= 6 ? c += 2 : a >= 4 && (c += 1), r >= 8 ? c += 3 : r >= 4 ? c += 2 : r >= 2 && (c += 1), s && (c -= 2), c >= 6 ? t : c >= 4 ? e : n
      }();
      window.EFFECTS_QUALITY = r, document.documentElement.classList.remove("araya-weak-device", "araya-medium-device", "araya-high-device"), document.body.classList.remove("araya-weak-device", "araya-medium-device", "araya-high-device"), r === n ? (document.documentElement.classList.add("araya-weak-device"), document.body.classList.add("araya-weak-device")) : r === e ? (document.documentElement.classList.add("araya-medium-device"), document.body.classList.add("araya-medium-device")) : (document.documentElement.classList.add("araya-high-device"), document.body.classList.add("araya-high-device"));
      const s = document.getElementById("bg-video");
      if (s)
        if (!window.getQualityProp("enableVideo") || window.matchMedia && window.matchMedia("(max-width:768px)").matches) {
          s.pause(), s.style.display = "none", s.firstChild && s.removeChild(s.firstChild);
          try {
            s.load()
          } catch (t) {}
        } else s.style.display = "", s.play().catch(function() {});
      window.getQualityProp("parallax") && r !== n && r !== e || window._parallaxHandler && (document.removeEventListener("mousemove", window._parallaxHandler, {
        passive: !0
      }), window._parallaxHandler = null), o() && function(o) {
        var a = document.getElementById("quality-toggle-btn");
        a && a.remove();
        var r = document.createElement("button");
        r.id = "quality-toggle-btn", r.type = "button", r.setAttribute("aria-label", "Toggle quality mode"), r.innerHTML = i[o], Object.assign(r.style, {
          position: "fixed",
          bottom: "70px",
          right: "15px",
          zIndex: "9999",
          padding: "6px 12px",
          fontSize: "12px",
          fontFamily: "Poppins, sans-serif",
          background: "rgba(30,28,26,.85)",
          color: "#f7e6ea",
          border: "1px solid rgba(217,154,173,0.35)",
          borderRadius: "8px",
          cursor: "pointer",
          transition: "opacity 0.3s",
          opacity: "0.7"
        }), r.addEventListener("mouseenter", function() {
          r.style.opacity = "1"
        }), r.addEventListener("mouseleave", function() {
          r.style.opacity = "0.7"
        }), r.addEventListener("click", function() {
          var i = [t, e, n],
            o = i.indexOf(window.EFFECTS_QUALITY),
            a = i[(o + 1) % i.length];
          try {
            localStorage.setItem("araya-quality", a)
          } catch {}
          window.location.reload()
        }), document.body.appendChild(r), document.addEventListener("keydown", function(t) {
          if ("q" === t.key && !t.ctrlKey && !t.metaKey && !t.altKey) {
            var e = t.target;
            if (e && ("INPUT" === e.tagName || "TEXTAREA" === e.tagName || e.isContentEditable)) return;
            r.click()
          }
        })
      }(r)
    }
  }();
const BIRTH_MONTH = 7,
  BIRTH_DAY = 22;

function getNextBirthday(t) {
  const e = t.getFullYear(),
    n = new Date(e, 7, 22, 0, 0, 0);
  return t > n ? new Date(e + 1, 7, 22, 0, 0, 0) : n
}

function formatCountdown(t) {
  const e = Math.floor(t / 864e5),
    n = Math.floor(t % 864e5 / 36e5),
    i = Math.floor(t % 36e5 / 6e4),
    o = Math.floor(t % 6e4 / 1e3);
  return e > 0 ? `${e} ngày ${n}h ${i}m ${o}s` : `${n.toString().padStart(2,"0")}h ${i.toString().padStart(2,"0")}m ${o.toString().padStart(2,"0")}s`
}

function isBirthdayToday(t) {
  return 22 === t.getDate() && 7 === t.getMonth()
}

function refreshBirthdayCountdown() {
  const t = document.getElementById("birthday-countdown");
  if (t) try {
    const e = new Date;
    if (isBirthdayToday(e)) return t.textContent = "🎉 Hôm nay là sinh nhật 🎉", void("function" == typeof window.triggerBirthdayFireworks && window.triggerBirthdayFireworks());
    const n = getNextBirthday(e).getTime() - e.getTime();
    if (n <= 0) return void(t.textContent = "🎉 Hôm nay là sinh nhật 🎉");
    t.textContent = formatCountdown(n)
  } catch (e) {
    console.error("Birthday countdown error:", e), t.textContent = "Lỗi tính toán"
  }
}
window.initBirthday = function() {
  refreshBirthdayCountdown(), window._registerVisibilityInterval ? window._registerVisibilityInterval("birthday", refreshBirthdayCountdown, 1e3) : setInterval(refreshBirthdayCountdown, 1e3);
  try {
    if ("1" === new URLSearchParams(window.location.search).get("test")) {
      const t = document.getElementById("test-fireworks-btn");
      t && (t.style.display = "inline", t.addEventListener("click", function() {
        "function" == typeof window.triggerBirthdayFireworks ? window.triggerBirthdayFireworks() : "function" == typeof window.triggerFireworks && window.triggerFireworks(.5 * window.innerWidth, .3 * window.innerHeight, {
          count: 60,
          speed: 5,
          radius: 4,
          colors: ["#d99aad", "#f0c8d4", "#f7e6ea", "#c77b94"]
        }), setTimeout(function() {
          "function" == typeof window.stopFireworksLoop && window.stopFireworksLoop()
        }, 8e3)
      }))
    }
  } catch (t) {}
};
const DISCORD_USER_ID = "951463256457879582",
  DISCORD_API_URL = `https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`,
  DISCORD_REFRESH_INTERVAL = 3e4,
  STATUS_MAP = {
    online: {
      text: "Online",
      color: "#43b581"
    },
    idle: {
      text: "Idle",
      color: "#faa61a"
    },
    dnd: {
      text: "Do Not Disturb",
      color: "#f04747"
    },
    offline: {
      text: "Offline",
      color: "#747f8d"
    }
  };

function getActivityText(t) {
  if (!t || !Array.isArray(t.activities)) return {
    title: "Không có hoạt động",
    details: "Đang không làm gì cả..."
  };
  const e = t.activities.find(t => 2 === t.type || "Spotify" === t.name),
    n = t.activities.find(t => 0 === t.type),
    i = t.activities.find(t => 4 === t.type && t.state);
  return e ? {
    title: `🎵 Spotify: ${e.details||e.state||"Nghe nhạc"}`,
    details: e.state || e.details || "Đang nghe Spotify"
  } : n ? {
    title: `🎮 ${n.name||"Đang chơi"}`,
    details: n.details || n.state || "Đang hoạt động"
  } : i ? {
    title: `💬 ${i.state}`,
    details: i.details || "Trạng thái tùy chỉnh"
  } : {
    title: "Không có hoạt động",
    details: "Đang không làm gì cả..."
  }
}

function applyDiscordStatus(t) {
  const e = document.getElementById("discord-status"),
    n = document.getElementById("discord-status-dot"),
    i = document.getElementById("widget-discord-status-text"),
    o = document.getElementById("widget-discord-dot"),
    a = document.getElementById("discord-activity-name"),
    r = document.getElementById("discord-activity-details"),
    s = document.getElementById("discord-activity-image"),
    c = document.getElementById("discord-activity-fallback-icon"),
    l = STATUS_MAP[t.discord_status] || STATUS_MAP.offline;
  e && (e.textContent = l.text), n && (n.style.color = l.color), i && (i.textContent = l.text), o && (o.style.color = l.color), s && (s.src = "assets/images/discord.webp", s.style.display = "block"), c && (c.style.display = "none");
  const d = getActivityText(t);
  a && (a.textContent = d.title), r && (r.textContent = d.details)
}
async function fetchDiscordPresenceData() {
  const t = await fetch(DISCORD_API_URL);
  if (!t.ok) throw new Error(`Discord Presence API error: ${t.status}`);
  const e = await t.json();
  if (!e.success || !e.data) throw new Error("Discord Presence response invalid");
  return e.data
}
async function refreshDiscordPresence() {
  try {
    applyDiscordStatus(await fetchDiscordPresenceData())
  } catch (t) {
    console.error("Discord Presence error:", t);
    const e = document.getElementById("discord-status"),
      n = document.getElementById("discord-status-dot"),
      i = document.getElementById("widget-discord-status-text"),
      o = document.getElementById("widget-discord-dot"),
      a = document.getElementById("discord-activity-name"),
      r = document.getElementById("discord-activity-details");
    e && (e.textContent = "Offline"), n && (n.style.color = STATUS_MAP.offline.color), i && (i.textContent = "Offline"), o && (o.style.color = STATUS_MAP.offline.color), a && (a.textContent = "Discord Disconnected"), r && (r.textContent = "Tạm thời không kết nối được.")
  }
}

function applyTheme(t) {
  document.body.classList.toggle("light", "light" === t), document.body.classList.toggle("dark", "dark" === t), localStorage.setItem("theme", t)
}

function initTheme() {
  const t = localStorage.getItem("theme"),
    e = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(t || (e ? "dark" : "light"));
  const n = document.getElementById("theme-toggle");
  n && n.addEventListener("click", window.toggleTheme)
}
window.initDiscordPresence = async function() {
  window._discordPresenceStarted || (window._discordPresenceStarted = !0, await refreshDiscordPresence(), window._registerVisibilityInterval ? window._registerVisibilityInterval("discord", refreshDiscordPresence, 3e4) : setInterval(refreshDiscordPresence, 3e4))
}, window.toggleTheme = function() {
  applyTheme(document.body.classList.contains("light") ? "dark" : "light")
}, window.initMusic = function() {
  const t = document.getElementById("bg-music");
  let e = document.getElementById("gh-play-btn"),
    n = document.getElementById("gh-prev-btn"),
    i = document.getElementById("gh-next-btn");
  const o = document.getElementById("gh-progress-wrap"),
    a = document.getElementById("gh-progress-fill"),
    r = document.getElementById("gh-time-current"),
    s = document.getElementById("gh-time-total"),
    c = document.getElementById("gh-song-title");
  if (!t || !e) return;
  const l = [{
    title: "Elegie",
    url: "assets/audio/MCK1.mp3"
  }, {
    title: "IDK",
    url: "assets/audio/MCK2.mp3"
  }, {
    title: "Wtf Bby I'm Lit",
    url: "assets/audio/MCK3.mp3"
  }, {
    title: "Anh Không Muốn Nó Dễ Dàng",
    url: "assets/audio/MCK4.mp3"
  }, {
    title: "Baby (feat. marzuz)",
    url: "assets/audio/MCK5.mp3"
  }, {
    title: "Yêu Anh Giet Anh",
    url: "assets/audio/MCK6.mp3"
  }, {
    title: "Mắt Môi Tay Chân (feat. Tage)",
    url: "assets/audio/MCK7.mp3"
  }, {
    title: "Đao Của Anh Vừa",
    url: "assets/audio/MCK8.mp3"
  }, {
    title: "Là Gì Của Nhau",
    url: "assets/audio/MCK9.mp3"
  }, {
    title: "Night In Prague",
    url: "assets/audio/MCK10.mp3"
  }, {
    title: "Một Cái Ôm",
    url: "assets/audio/MCK11.mp3"
  }, {
    title: "Liệm",
    url: "assets/audio/MCK12.mp3"
  }, {
    title: "Nếu Như Ta Chẳng Còn (feat. A$AP Ướt Mi)",
    url: "assets/audio/MCK13.mp3"
  }, {
    title: "Ai Mới Là Kẻ Xấu Xa",
    url: "assets/audio/MCK14.mp3"
  }, {
    title: "Slippery (feat. Tùng Dương)",
    url: "assets/audio/MCK15.mp3"
  }, {
    title: "Intenpol",
    url: "assets/audio/MCK16.mp3"
  }, {
    title: "Tây Thi",
    url: "assets/audio/MCK17.mp3"
  }, {
    title: "Hút Và Hút",
    url: "assets/audio/MCK18.mp3"
  }, {
    title: "Dưa Chua",
    url: "assets/audio/MCK19.mp3"
  }, {
    title: "Xa Xôi (feat. Obito)",
    url: "assets/audio/MCK20.mp3"
  }, {
    title: "Che Phủ",
    url: "assets/audio/MCK21.mp3"
  }, {
    title: "Oanh M = Thuoc",
    url: "assets/audio/MCK22.mp3"
  }, {
    title: "Ghet Xog Lai Thik",
    url: "assets/audio/MCK23.mp3"
  }, {
    title: "Nhìn Kẻ Thù Của Tao",
    url: "assets/audio/MCK24.mp3"
  }, {
    title: "Envy (feat. THANHDRAW)",
    url: "assets/audio/MCK25.mp3"
  }, {
    title: "Cảm Ơn",
    url: "assets/audio/MCK26.mp3"
  }, {
    title: "Không Cần Lo Cho Tao",
    url: "assets/audio/MCK27.mp3"
  }, {
    title: "Huh (feat. RPT Orijinn & THANHDRAW)",
    url: "assets/audio/MCK28.mp3"
  }, {
    title: "Nguyễn Văn Mười",
    url: "assets/audio/MCK29.mp3"
  }, {
    title: "Thịt Lợn",
    url: "assets/audio/MCK30.mp3"
  }];
  let d = 0;

  function u(t) {
    if (isNaN(t) || !isFinite(t)) return "0:00";
    return `${Math.floor(t/60)}:${Math.floor(t%60).toString().padStart(2,"0")}`
  }

  function m() {
    t.paused ? e.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-play"/></svg>' : e.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-pause"/></svg>'
  }

  function p() {
    if (r && (r.textContent = u(t.currentTime)), s && t.duration && (s.textContent = u(t.duration)), t.duration && a) {
      const e = t.currentTime / t.duration;
      a.style.transform = `scaleX(${e})`
    }
  }

  function y(e, n = !1) {
    e < 0 || e >= l.length || (d = e, t.pause(), t.src = l[d].url, t.load(), c && (c.textContent = l[d].title), m(), n && (window.__bgUserPaused = !1, t.play().then(() => {
      m()
    }).catch(t => {
      console.warn("Chờ người dùng tương tác để phát:", t), m()
    })))
  }

  function g() {
    let t = d + 1;
    t >= l.length && (t = 0), y(t, !0)
  }
  window.__bgUserPaused = !1, document.addEventListener("pointerdown", function() {
    window.__bgGestureUnlockDone || (window.__bgGestureUnlockDone = !0, !window.__bgUserPaused && t.paused && t.play().then(() => {
      m()
    }).catch(() => {
      m()
    }))
  }, {
    once: !0,
    passive: !0
  });
  const f = e.cloneNode(!0);
  if (e.parentNode.replaceChild(f, e), e = f, e.addEventListener("click", function() {
      t.paused ? t.play().then(() => {
        window.__bgUserPaused = !1, m()
      }).catch(t => console.error("Lỗi phát:", t)) : (window.__bgUserPaused = !0, t.pause(), m())
    }), n) {
    const t = n.cloneNode(!0);
    n.parentNode.replaceChild(t, n), n = t, n.addEventListener("click", function() {
      let t = d - 1;
      t < 0 && (t = l.length - 1), y(t, !0)
    })
  }
  if (i) {
    const t = i.cloneNode(!0);
    i.parentNode.replaceChild(t, i), i = t, i.addEventListener("click", g)
  }
  t.ondataavailable = null, t.ontimeupdate = p, t.onloadedmetadata = p, t.onended = function() {
    g()
  }, o && (o.onclick = function(e) {
    const n = o.getBoundingClientRect(),
      i = e.clientX - n.left;
    t.duration && (t.currentTime = i / n.width * t.duration)
  }), y(0, !1)
};
let _introTypingTimeout = null;

function initIntro() {
  const t = document.getElementById("intro");
  if (!t) return;
  const e = document.getElementById("intro-title-text");
  if (e) {
    const n = "Kazuki Araya";
    let i = 0;
    _introTypingTimeout && (clearTimeout(_introTypingTimeout), _introTypingTimeout = null),
      function o() {
        i < n.length ? (e.textContent = n.slice(0, i + 1) + "|", i += 1, _introTypingTimeout = setTimeout(o, 60 + 60 * Math.random())) : (e.textContent = n, enableIntroClick(t))
      }()
  } else enableIntroClick(t)
}

function enableIntroClick(t) {
  const e = t._clickHandler;
  e && t.removeEventListener("click", e);
  const n = function() {
    if (t.classList.add("hide-intro"), t.style.pointerEvents = "none", "function" == typeof window.toggleMusic) {
      const t = document.getElementById("bg-music");
      t && t.paused && window.toggleMusic()
    }
    t.removeEventListener("click", n), t._clickHandler = null
  };
  t._clickHandler = n, t.addEventListener("click", n)
}
const typingRoles = ["Anime Fan", "Gamer", "Student", "Streamer"];
let roleIndex = 0,
  charIndex = 0,
  typingDirection = 1,
  typingTimeout = null;

function getTypingDelay() {
  return 1 === typingDirection ? 60 + 60 * Math.random() : 30 + 20 * Math.random()
}

function updateTyping() {
  const t = document.getElementById("typing");
  if (!t) return void(charIndex = 0);
  const e = typingRoles[roleIndex];
  if (1 === typingDirection) {
    if (t.textContent = e.slice(0, charIndex + 1), charIndex += 1, charIndex >= e.length) return typingDirection = -1, void(typingTimeout = setTimeout(updateTyping, 2e3 + 1e3 * Math.random()))
  } else if (t.textContent = e.slice(0, charIndex - 1), charIndex -= 1, charIndex <= 0) return typingDirection = 1, roleIndex = (roleIndex + 1) % typingRoles.length, void(typingTimeout = setTimeout(updateTyping, 400));
  typingTimeout = setTimeout(updateTyping, getTypingDelay())
}

function initTyping() {
  document.getElementById("typing") && (typingTimeout && (clearTimeout(typingTimeout), typingTimeout = null), roleIndex = 0, charIndex = 0, typingDirection = 1, updateTyping())
}

function initGitHubStats() {
  const t = document.getElementById("github-repos"),
    e = document.getElementById("github-followers"),
    n = document.getElementById("github-created");
  fetch("https://api.github.com/users/kazuki-araya").then(t => {
    if (!t.ok) throw new Error("GitHub user not found");
    return t.json()
  }).then(i => {
    t && (t.textContent = i.public_repos || "0"), e && (e.textContent = i.followers || "0"), n && (n.textContent = i.created_at ? formatGitHubDate(i.created_at) : "--")
  }).catch(() => {
    t && (t.textContent = "--"), e && (e.textContent = "--"), n && (n.textContent = "--")
  })
}

function formatGitHubDate(t) {
  return `${new Date(t).getFullYear()}`
}

function initSectionReveal() {
  if (!("IntersectionObserver" in window)) return void document.querySelectorAll(".reveal").forEach(t => t.classList.add("is-visible"));
  const t = new IntersectionObserver(e => {
    e.forEach(e => {
      e.isIntersecting && (e.target.classList.add("is-visible"), t.unobserve(e.target))
    })
  }, {
    rootMargin: "0px 0px -120px 0px",
    threshold: .2
  });
  document.querySelectorAll(".reveal").forEach(e => t.observe(e))
}

function calculateAge(t) {
  const e = new Date;
  let n = e.getFullYear() - t.getFullYear();
  const i = e.getMonth() - t.getMonth();
  return (i < 0 || 0 === i && e.getDate() < t.getDate()) && (n -= 1), n
}
window.initProfileWidgets = function() {
  "function" == typeof window.initDiscordPresence && window.initDiscordPresence(), initGitHubStats(), initSectionReveal()
}, window.calculateAge = calculateAge;
const birthday = new Date(2009, 7, 22);

function copyValorant() {
  navigator.clipboard.writeText("Ngân Anh#meo"), alert("Đã copy ID Valorant")
}

function copyLQ() {
  navigator.clipboard.writeText("姓•┊Araya"), alert("Đã copy ID Liên Quân")
}

function copyTFT() {
  navigator.clipboard.writeText("Kazukiaraya#ruru"), alert("Đã copy ID TFT")
}

function initPopup() {}
window.initAge = function() {
  const t = document.getElementById("age");
  t && (t.textContent = ` ${calculateAge(birthday)} tuổi`)
}, window.openAbout = function() {
  if (document.getElementById("about-overlay")) {
    const t = document.getElementById("about-overlay").querySelector(".about-dialog");
    return void(t && t.focus())
  }
  const t = document.createElement("div");
  t.id = "about-overlay", t.setAttribute("role", "dialog"), t.setAttribute("aria-modal", "true"), t.style.position = "fixed", t.style.inset = "0", t.style.display = "flex", t.style.justifyContent = "center", t.style.alignItems = "center", t.style.background = "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6))", t.style.zIndex = "100000", t.innerHTML = '\n<div class="about-dialog" tabindex="-1">\n<h2 style="margin:0 0 8px 0;color:white">Trương Đình Hiệp</h2>\n<p style="margin:4px 0;color:#b8aea2">my birthday: 22/08/2009</p>\n<p id="age-popup" class="age-text" style="margin:6px 0;color:#d99aad"></p>\n<p style="margin:8px 0;color:#b8aea2">ĐT419, Hòa Phú, Chương Mỹ, Hà Nội, Việt Nam</p>\n<div class="about-game-list">\n<div class="about-game-row">\n<img src="assets/images/valorant-logo.webp" style="width:18px;height:18px;" alt="Valorant">\n<span>Valorant</span>\n<button class="copy-btn" data-copy="Ngân Anh#meo">copy idgame</button>\n</div>\n<div class="about-game-row">\n<img src="assets/images/lien-quan.webp" style="width:18px;height:18px;" alt="Liên Quân">\n<span>Liên Quân Mobile</span>\n<button class="copy-btn" data-copy="姓•┊Araya">copy idgame</button>\n</div>\n<div class="about-game-row">\n<img src="assets/images/tft-icon.webp" style="width:18px;height:18px;" alt="TFT">\n<span>Đấu Trường Chân Lý</span>\n<button class="copy-btn" data-copy="Kazukiaraya#ruru">copy idgame</button>\n</div>\n</div>\n<p style="margin-top:10px;color:#b8aea2">📚 THPT Chương Mỹ B</p>\n<p style="margin:0 0 12px 0;color:#b8aea2">💖 Nakano Miku</p>\n<button class="about-close"\nstyle="padding:10px 14px;border-radius:8px;border:none;background:#d99aad;color:#161012;">\nĐóng\n</button>\n</div>\n', document.body.appendChild(t);
  const e = t.querySelector(".about-dialog"),
    n = t.querySelector(".about-close"),
    i = t.querySelectorAll(".copy-btn"),
    o = new Date(2009, 7, 22),
    a = t.querySelector("#age-popup");

  function r() {
    document.removeEventListener("keydown", s), t.remove()
  }

  function s(t) {
    "Escape" === t.key && r()
  }
  a && (a.textContent = " " + calculateAge(o) + " tuổi"), i.forEach(t => {
    t.addEventListener("click", () => {
      const e = t.getAttribute("data-copy") || "";
      navigator.clipboard.writeText(e).then(() => {
        t.textContent = "Copied", setTimeout(() => t.textContent = "copy idgame", 1200)
      }).catch(() => {})
    })
  }), n.addEventListener("click", r), t.addEventListener("click", e => {
    e.target === t && r()
  }), document.addEventListener("keydown", s), setTimeout(() => {
    e && e.focus()
  }, 10)
};
const correctHash = "63b58ddff48fa640e8d306323996581f1a1f02f7f12ce31f6ac2e61f8a9b91e0";
async function hash(t) {
  const e = (new TextEncoder).encode(t),
    n = await crypto.subtle.digest("SHA-256", e);
  return Array.from(new Uint8Array(n)).map(t => t.toString(16).padStart(2, "0")).join("")
}

function openSecretRoom() {
  const t = new Audio("assets/audio/want u.m4a");
  t.loop = !0, t.play().catch(() => {});
  const e = document.createElement("canvas");
  e.style.position = "fixed", e.style.inset = "0", e.style.zIndex = "99998", e.style.pointerEvents = "none", document.body.appendChild(e);
  const n = e.getContext("2d");
  e.width = window.innerWidth, e.height = window.innerHeight, window.addEventListener("resize", () => {
    e.width = window.innerWidth, e.height = window.innerHeight
  });
  let i = [],
    o = null;

  function a() {
    i.push({
      x: Math.random() * e.width,
      y: -20,
      size: 6 * Math.random() + 4,
      speed: 2 * Math.random() + 1,
      drift: 2 * Math.random() - 1
    })
  }! function() {
    let t = 0,
      r = 0;
    o = requestAnimationFrame(function s(c) {
      t || (t = c);
      const l = c - t;
      for (t = c, r += l; r >= 200;) a(), r -= 200;
      n.clearRect(0, 0, e.width, e.height);
      for (let t = i.length - 1; t >= 0; t--) {
        const o = i[t];
        o.y += o.speed, o.x += o.drift, n.fillStyle = "rgba(240,200,212,0.75)", n.beginPath(), n.arc(o.x, o.y, o.size, 0, 2 * Math.PI), n.fill(), o.y > e.height && i.splice(t, 1)
      }
      o = requestAnimationFrame(s)
    })
  }();
  let r = document.createElement("div");
  r.style.position = "fixed", r.style.inset = "0", r.style.display = "flex", r.style.justifyContent = "center", r.style.alignItems = "center", r.style.zIndex = "99999", r.style.background = "rgba(10,9,8,0.82)", r.style.willChange = "opacity", r.innerHTML = '\n<div style="\nbackground:rgba(30,28,26,.98);\npadding:35px;\nborder-radius:16px;\ntext-align:center;\nbackdrop-filter:none;\n-webkit-backdrop-filter:none;\nbox-shadow:0 20px 50px rgba(0,0,0,.4);\nborder:1px solid rgba(255,255,255,.06);\nmax-width:350px;\nwidth:90%;\ncolor:#f7e6ea;\n">\n<h2 id="secretTitle">room secret</h2>\n<p>こんにちは</p>\n<p>📞 0974841943</p>\n<a href="https://www.facebook.com/share/1JkxtfpxmX/?mibextid=wwXIfr"\ntarget="_blank"\nrel="noopener noreferrer"\nclass="secret-link"\nid="hiddenPortal"\nstyle="display:none;">\nHidden Portal\n</a>\n<br>\n<button id="closeSecret"\nstyle="\nmargin-top:15px;\npadding:10px 18px;\nborder:none;\nborder-radius:8px;\nbackground:#d99aad;\ncolor:#161012;\ncursor:pointer;\n">\nĐóng\n</button>\n</div>\n', document.body.appendChild(r);
  let s = 0;
  const c = document.getElementById("secretTitle"),
    l = document.getElementById("hiddenPortal");
  c.addEventListener("click", () => {
    s++, 3 === s && (l.style.display = "inline-block")
  }), document.getElementById("closeSecret").onclick = function() {
    t.pause();
    try {
      void 0 !== o && o && cancelAnimationFrame(o)
    } catch (t) {}
    e.remove(), r.remove()
  }
}

function openPortal(t) {
  let e = document.createElement("div");
  e.className = "portal", e.innerHTML = '<div class="portal-circle"></div>', document.body.appendChild(e), setTimeout(() => {
    e.remove(), t && t()
  }, 1200)
}

function initSecret() {
  const t = document.querySelector(".avatar");
  let e;
  t && t.addEventListener("click", t => {
    clearTimeout(e), e = setTimeout(() => {
      triggerFireworks(t.clientX, t.clientY, {
        count: 20,
        speed: 4,
        radius: 3,
        colors: ["#d99aad", "#f0c8d4", "#c77b94", "#f7e6ea"]
      })
    }, 50)
  });
  const n = document.getElementById("discord-status"),
    i = document.querySelector(".status-badge") || n;
  i && n && (i.style.cursor = "pointer", i.title = "Double-click when Online to open the secret", i.addEventListener("dblclick", () => {
    "online" === n.textContent.trim().toLowerCase() && openSecret()
  }));
  const o = document.querySelector(".hero-description");
  o && (o.style.cursor = "pointer", o.title = "Double-click to reveal the secret", o.addEventListener("dblclick", t => {
    t.preventDefault(), openSecret()
  }))
}

function initLinks() {
  document.querySelectorAll("a.link").forEach(t => {
    t.addEventListener("click", () => {
      const t = document.getElementById("click-sound");
      t && (t.currentTime = 0, t.play().catch(() => {}))
    })
  });
  const t = document.getElementById("menu-social-trigger");
  t && t.addEventListener("click", t => {
    t.preventDefault(), toggleLinks()
  });
  const e = document.querySelector(".link-popup-close");
  e && e.addEventListener("click", toggleLinks);
  const n = document.getElementById("link-popup");
  n && n.addEventListener("click", t => {
    t.target === n && toggleLinks()
  })
}
window.openSecret = async function() {
  let t = prompt("Nhập mật khẩu:");
  if (null === t) return;
  t = t.trim();
  await hash(t) === correctHash ? openPortal(() => {
    openSecretRoom()
  }) : alert("Sai mật khẩu")
}, window.toggleLinks = function() {
  const t = document.getElementById("link-popup");
  if (!t) return;
  const e = !t.classList.contains("open");
  t.classList.toggle("open", e), t.setAttribute("aria-hidden", e ? "false" : "true")
}, window.initVisitor = function() {
  const t = "kazuki_visitors",
    e = "kazuki_visited",
    n = ["https://api.counterapi.dev/v1/kazukiaraya/visits/up", "https://api.countapi.xyz/hit/kazuki-araya/visits", "https://countapi.xyz/hit/kazuki-araya/visits", "https://api.visitorcount.xyz/hit/kazuki-araya"];

  function i() {
    return parseInt(localStorage.getItem(t)) || 0
  }

  function o(e) {
    localStorage.setItem(t, e.toString())
  }

  function a(t) {
    const e = document.getElementById("visitor-count");
    if (!e) return;
    const n = t;
    let i = 0;
    const o = Math.min(30, n),
      a = Math.max(1, Math.ceil(n / o)),
      r = setInterval(() => {
        i += a, i >= n && (i = n, clearInterval(r)), e.textContent = i.toLocaleString()
      }, 20)
  }!async function() {
    !sessionStorage.getItem(e) && (sessionStorage.setItem(e, "1"), o(i() + 1)), a(i());
    for (const t of n) try {
      const e = await fetch(t, {
        signal: AbortSignal.timeout(3e3)
      });
      if (!e.ok) continue;
      const n = await e.json();
      if (n && n.value) return o(n.value), void a(n.value)
    } catch (t) {
      continue
    }
  }()
};
const SPOTIFY_CONFIG = {
    clientId: "",
    clientSecret: "",
    redirectUri: window.location.origin,
    scopes: "user-read-currently-playing user-read-recently-played"
  },
  SPOTIFY_TOKEN_KEY = "kazuki_spotify_token",
  SPOTIFY_REFRESH_KEY = "kazuki_spotify_refresh",
  SPOTIFY_CACHE_KEY = "kazuki_spotify_last_track";
async function getSpotifyAccessToken() {
  const t = localStorage.getItem(SPOTIFY_TOKEN_KEY);
  if (t) try {
    const e = JSON.parse(t);
    if (e.expires_at > Date.now()) return e.access_token
  } catch (t) {}
  return null
}
let spotifyPlayerReady = !1;

function updateSpotifyUI(t, e) {
  if (!document.getElementById("spotify-realtime-widget")) return;
  const n = document.getElementById("spotify-album-cover"),
    i = document.getElementById("spotify-track-name"),
    o = document.getElementById("spotify-track-artist"),
    a = document.getElementById("spotify-progress-block"),
    r = document.getElementById("spotify-fallback-msg"),
    s = document.getElementById("spotify-playing-status"),
    c = document.getElementById("spotify-status-dot");
  t ? (n && (n.src = t.albumArt || t.cover || "assets/images/discord.webp"), i && (i.textContent = t.name || "Không rõ tên bài"), o && (o.textContent = t.artist || "Không rõ nghệ sĩ"), e && t.progressMs && t.durationMs ? (a && (a.style.display = "flex"), r && (r.style.display = "none"), updateSpotifyProgress(t.progressMs, t.durationMs)) : (a && (a.style.display = "none"), r && (r.style.display = "block")), s && (s.textContent = e ? "Đang nghe" : "Gần đây"), c && (c.style.color = e ? "#1DB954" : "#747f8d")) : (i && (i.textContent = "Không có bài hát"), o && (o.textContent = "Chưa nghe nhạc gần đây"), a && (a.style.display = "none"), r && (r.style.display = "block"), r && (r.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-info-circle"/></svg> Đăng nhập Spotify để hiển thị'), s && (s.textContent = "Chưa kết nối"), c && (c.style.color = "#747f8d"))
}
let spotifyProgressInterval = null;

function updateSpotifyProgress(t, e) {
  const n = document.getElementById("spotify-progress-current"),
    i = document.getElementById("spotify-progress-total"),
    o = document.getElementById("spotify-progress-fill");
  if (!n || !i || !o) return;
  const a = Math.floor(e / 1e3);
  i.textContent = formatSpotifyTime(a), spotifyProgressInterval && clearInterval(spotifyProgressInterval);
  let r = Math.floor(t / 1e3);
  n.textContent = formatSpotifyTime(r);
  o.style.transform = "scaleX(" + r / a + ")", spotifyProgressInterval = setInterval(() => {
    r++, r > a && (r = a), n.textContent = formatSpotifyTime(r), o.style.transform = "scaleX(" + r / a + ")", r >= a && clearInterval(spotifyProgressInterval)
  }, 1e3)
}

function formatSpotifyTime(t) {
  if (isNaN(t)) return "0:00";
  return `${Math.floor(t/60)}:${(t%60).toString().padStart(2,"0")}`
}
async function fetchSpotifyFromLanyard() {
  try {
    const t = await fetch("https://api.lanyard.rest/v1/users/951463256457879582", {
      signal: AbortSignal.timeout(5e3)
    });
    if (!t.ok) return null;
    const e = await t.json();
    if (!e.success || !e.data) return null;
    const n = (e.data.activities || []).find(t => "Spotify" === t.name);
    return n ? {
      name: n.details || n.state || "Unknown",
      artist: n.state || n.details || "Unknown",
      albumArt: n.assets?.large_image?.replace("spotify:", "https://i.scdn.co/image/") || null,
      progressMs: n.timestamps?.start ? Date.now() - n.timestamps.start : 0,
      durationMs: n.timestamps?.end ? n.timestamps.end - n.timestamps.start : 0,
      isPlaying: !0
    } : null
  } catch (t) {
    return null
  }
}

function cacheTrack(t) {
  try {
    const e = JSON.parse(localStorage.getItem(SPOTIFY_CACHE_KEY)) || [];
    e.unshift({
      ...t,
      timestamp: Date.now()
    }), e.length > 5 && (e.length = 5), localStorage.setItem(SPOTIFY_CACHE_KEY, JSON.stringify(e))
  } catch (t) {}
}

function getLastCachedTrack() {
  try {
    const t = JSON.parse(localStorage.getItem(SPOTIFY_CACHE_KEY));
    if (t && t.length > 0) return t[0]
  } catch (t) {}
  return null
}
async function refreshSpotify() {
  const t = await fetchSpotifyFromLanyard();
  if (t && t.isPlaying) return cacheTrack(t), void updateSpotifyUI(t, !0);
  const e = await getSpotifyAccessToken();
  if (e) try {
    const t = await fetch("https://api.spotify.com/v1/me/player/currently-playing", {
      headers: {
        Authorization: `Bearer ${e}`
      },
      signal: AbortSignal.timeout(5e3)
    });
    if (t.ok && 204 !== t.status) {
      const e = await t.json();
      if (e && e.item) {
        const t = {
          name: e.item.name,
          artist: e.item.artists.map(t => t.name).join(", "),
          albumArt: e.item.album?.images?.[0]?.url || null,
          progressMs: e.progress_ms || 0,
          durationMs: e.item.duration_ms || 0,
          isPlaying: e.is_playing || !1
        };
        return cacheTrack(t), void updateSpotifyUI(t, e.is_playing)
      }
    }
    const n = await fetch("https://api.spotify.com/v1/me/player/recently-played?limit=1", {
      headers: {
        Authorization: `Bearer ${e}`
      },
      signal: AbortSignal.timeout(5e3)
    });
    if (n.ok) {
      const t = await n.json();
      if (t.items && t.items.length > 0) {
        const e = t.items[0].track;
        return void updateSpotifyUI({
          name: e.name,
          artist: e.artists.map(t => t.name).join(", "),
          albumArt: e.album?.images?.[0]?.url || null,
          progressMs: 0,
          durationMs: e.duration_ms || 0,
          isPlaying: !1
        }, !1)
      }
    }
  } catch (t) {}
  const n = getLastCachedTrack();
  if (n) {
    updateSpotifyUI(n, !1);
    const t = document.getElementById("spotify-fallback-msg");
    if (t) {
      const e = Math.floor((Date.now() - n.timestamp) / 6e4);
      t.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-history"/></svg> ' + (e > 0 ? `${e} phút trước` : "Vừa xong")
    }
    return
  }
  updateSpotifyUI(null, !1)
}
window.initSpotify = function() {
  window._spotifyInitialized || (window._spotifyInitialized = !0, refreshSpotify(), window._registerVisibilityInterval ? window._registerVisibilityInterval("spotify", refreshSpotify, 15e3) : setInterval(refreshSpotify, 15e3))
};
let _sakuraAnimationId = null,
  _sakuraPaused = !1;

function initSakuraEffect() {
  const t = document.getElementById("sakura-canvas");
  if (!t) return;
  try {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return void(t.style.display = "none");
    if ((navigator.hardwareConcurrency || 4) <= 2) return void(t.style.display = "none")
  } catch (t) {}
  const e = window.getQualityProp ? window.getQualityProp("sakuraPetals") : 22,
    n = !window.getQualityProp || window.getQualityProp("sakuraShadow"),
    i = window.getQualityProp ? window.getQualityProp("sakuraFPS") : 20,
    o = window.getQualityProp ? window.getQualityProp("canvasScale") : 1;
  if (e <= 0) return void(t.style.display = "none");
  _sakuraAnimationId && (cancelAnimationFrame(_sakuraAnimationId), _sakuraAnimationId = null);
  const a = document.documentElement.classList.contains("araya-weak-device"),
    r = t.getContext("2d");
  r.imageSmoothingEnabled = !1;
  let s = 0,
    c = null;

  function l() {
    const e = Math.floor(window.innerWidth * o),
      n = Math.floor(window.innerHeight * o);
    t.width = e, t.height = n, t.style.width = window.innerWidth + "px", t.style.height = window.innerHeight + "px", r.setTransform(o, 0, 0, o, 0, 0)
  }
  l(), window.addEventListener("resize", function() {
    c || (c = setTimeout(function() {
      l(), c = null
    }, 100))
  }, {
    passive: !0
  });
  const d = [],
    u = a ? Math.ceil(.7 * e) : e;

  function m(e) {
    e.depth = Math.random(), e.x = Math.random() * t.width, e.y = -20 - 100 * Math.random(), e.size = 4 + 10 * e.depth, e.speedY = .3 + 1.2 * e.depth, e.speedX = (1 * Math.random() - .5) * (e.depth + .3), e.angle = Math.random() * Math.PI * 2, e.spin = (.02 * Math.random() - .01) * (e.depth + .5), e.swing = 3 * Math.random() * (e.depth + .5)
  }

  function p() {
    return {
      depth: 0,
      x: 0,
      y: 0,
      size: 0,
      speedY: 0,
      speedX: 0,
      angle: 0,
      spin: 0,
      swing: 0
    }
  }
  for (let t = 0; t < u; t++) {
    const t = p();
    m(t), d.push(t)
  }
  const y = t.height + 20;

  function g(e) {
    e.y += e.speedY, e.x += Math.sin(e.angle + s) * e.swing + e.speedX, e.angle += e.spin, e.y > y && (e.y = -20, e.x = Math.random() * t.width)
  }

  function f(t) {
    r.save(), r.translate(t.x, t.y), r.rotate(t.angle), r.globalAlpha = .4 + .6 * t.depth, r.fillStyle = "rgba(255,182,193,0.95)", r.beginPath(), r.ellipse(0, 0, t.size, .6 * t.size, Math.PI / 4, 0, 2 * Math.PI), r.fill(), r.restore()
  }
  const h = i >= 55,
    w = 1e3 / i;
  let v = 0,
    b = 0;
  _sakuraAnimationId = requestAnimationFrame(function e(i) {
    if (_sakuraAnimationId = requestAnimationFrame(e), !_sakuraPaused) {
      if (h) {
        if (i - v < w) return;
        v = i
      } else {
        if (i - b < w) return;
        b = i
      }
      s += .01, r.clearRect(0, 0, t.width, t.height), n && (r.shadowColor = "rgba(217,154,173,0.35)", r.shadowBlur = 10);
      for (let t = 0; t < d.length; t++) g(d[t]), f(d[t])
    }
  }), document.addEventListener("visibilitychange", function() {
    _sakuraPaused = document.hidden
  })
}

function initCopyButtons() {
  document.querySelectorAll(".copy-button[data-target]").forEach(t => {
    t.addEventListener("click", () => {
      const e = t.getAttribute("data-target");
      e && copyGameID(e)
    })
  })
}

function initMisc() {
  const t = !window.getQualityProp || window.getQualityProp("parallax");
  if (window.innerWidth > 1024 && t) {
    let t = null;
    window._parallaxHandler = function(e) {
      t || (t = requestAnimationFrame(function() {
        const n = 2 * (e.clientX / window.innerWidth - .5),
          i = 2 * (e.clientY / window.innerHeight - .5);
        document.documentElement.style.setProperty("--parallax-x", n.toFixed(2)), document.documentElement.style.setProperty("--parallax-y", i.toFixed(2)), t = null
      }))
    }, document.addEventListener("mousemove", window._parallaxHandler, {
      passive: !0
    })
  }
  if (document.addEventListener("copy", function() {}), "serviceWorker" in navigator && window.addEventListener("load", function() {
      navigator.serviceWorker.register("./sw.js").then(function(t) {
        try {
          t.update()
        } catch (t) {}
        try {
          navigator.serviceWorker.getRegistrations().then(function(t) {
            t.forEach(function(t) {
              try {
                t.update()
              } catch (t) {}
            })
          })
        } catch (t) {}
        t.addEventListener("updatefound", function() {
          const e = t.installing;
          e.addEventListener("statechange", function() {
            "installed" === e.state && navigator.serviceWorker.controller && window.location.reload()
          })
        })
      }).catch(function(t) {
        console.error("SW registration failed:", t)
      })
    }), window.location.search.includes("fbclid=")) {
    const t = new URL(window.location);
    t.searchParams.delete("fbclid");
    const e = t.pathname + (t.searchParams.toString() ? "?" + t.searchParams.toString() : "") + t.hash;
    window.history.replaceState({}, document.title, e)
  }
}

function fallbackCopyToClipboard(t, e) {
  const n = document.createElement("textarea");
  n.value = t, n.style.position = "fixed", n.style.opacity = "0", document.body.appendChild(n), n.select();
  try {
    document.execCommand("copy"), showCopyFeedback(e)
  } catch (t) {
    console.error("Copy failed:", t)
  }
  document.body.removeChild(n)
}

function showCopyFeedback(t) {
  t && t.classList.contains("copy-button") && (t.classList.add("copied"), t.disabled = !0, setTimeout(() => {
    t.classList.remove("copied"), t.disabled = !1
  }, 2e3))
}

function detectIsMobile() {
  const t = navigator.userAgent || navigator.vendor || window.opera || "",
    e = /Mobi|Android|iPhone|iPad|iPod|Tablet|webOS|BlackBerry|Opera Mini/i.test(t) || window.matchMedia("(pointer: coarse)").matches;
  return document.body.classList.toggle("device-mobile", e), document.body.classList.toggle("device-desktop", !e), window.isMobileDevice = e, e
}

function initIntersectionObserver() {
  const t = document.querySelectorAll("img[loading='lazy']"),
    e = new IntersectionObserver((t, e) => {
      t.forEach(t => {
        if (t.isIntersecting) {
          const n = t.target;
          n.src && "" !== n.src && (n.style.opacity = "0", n.style.transition = "opacity 0.3s ease", n.complete && 0 !== n.naturalWidth ? n.style.opacity = "1" : n.onload = () => {
            n.style.opacity = "1"
          }), e.unobserve(n)
        }
      })
    }, {
      rootMargin: "50px 0px",
      threshold: .01
    });
  t.forEach(t => e.observe(t))
}! function() {
  "use strict";
  let t = null,
    e = !1;
  let n = !1,
    i = null,
    o = 0;
  window.initFireworksEffect = function(n) {
    (n = n || {}).autoStart;
    const i = "number" == typeof n.intensity ? n.intensity : 0,
      a = window.EFFECTS_QUALITY || "high",
      r = window.getQualityProp ? window.getQualityProp("fireworksParticles") : 30,
      s = !window.getQualityProp || window.getQualityProp("fireworksTrail"),
      c = "low" === a;
    if (o = i, t) {
      t.stop(!0);
      const e = document.getElementById("fireworks-container");
      e && e.remove(), t = null
    }
    if (document.documentElement.classList.contains("araya-weak-device")) return;
    const l = window.Fireworks?.default || window.Fireworks;
    if (!l) return function() {
      if (!e && !window.Fireworks) {
        e = !0;
        var t = document.createElement("script");
        t.src = "https://cdn.jsdelivr.net/npm/fireworks-js@2.10.8/dist/index.umd.js", t.async = !0, document.head.appendChild(t)
      }
    }(), console.warn("⚠️ Fireworks library not loaded yet, retrying..."), void setTimeout(function() {
      window.initFireworksEffect(n)
    }, 500);
    const d = document.createElement("div");
    d.id = "fireworks-container", d.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:auto;z-index:0", document.body.insertBefore(d, document.body.firstChild);
    try {
      t = new l(d, {
        opacity: c ? .2 : .3,
        acceleration: 1.02,
        friction: .97,
        gravity: 1.5,
        particles: r,
        traceLength: c ? 2 : 3,
        traceSpeed: c ? 8 : 10,
        explosion: c ? 3 : 5,
        intensity: i,
        flickering: c ? 30 : 50,
        trail: s,
        hue: {
          min: 0,
          max: 360
        },
        brightness: {
          min: 50,
          max: 80
        },
        decay: {
          min: .015,
          max: .03
        },
        rocketsPoint: {
          min: 40,
          max: 60
        },
        lineStyle: "round",
        lineWidth: {
          explosion: {
            min: 1,
            max: 3
          },
          trace: {
            min: 1,
            max: 2
          }
        },
        delay: {
          min: 30,
          max: 60
        },
        mouse: {
          click: !0,
          move: !1,
          max: c ? 1 : 3
        },
        boundaries: {
          x: 50,
          y: 50,
          width: window.innerWidth,
          height: window.innerHeight
        },
        sound: {
          enabled: !1
        },
        autoresize: !0
      }), t.start(), window._fwVisBound || (window._fwVisBound = !0, document.addEventListener("visibilitychange", function() {
        t && (document.hidden ? t.pause() : t.start())
      }))
    } catch (t) {
      console.error("⚠️ Failed to initialize fireworks:", t)
    }
  }, window.triggerFireworks = function(e, n, i) {
    if (!t) return window.initFireworksEffect(), void setTimeout(function() {
      window.triggerFireworks(e, n, i)
    }, 300);
    var o = i && i.count || 1;
    t.launch(o)
  }, window.triggerBirthdayFireworks = function() {
    if (!n) {
      n = !0, window.initFireworksEffect({
        autoStart: !0,
        intensity: 120
      }), t && t.launch(10);
      var e = 0;
      setTimeout(function n() {
        e >= 30 || (e++, t && t.launch(5 + Math.floor(4 * Math.random())), i = setTimeout(n, 400))
      }, 600)
    }
  }, window.stopFireworksLoop = function() {
    i && (clearTimeout(i), i = null), n = !1
  }, window.stopFireworks = function() {
    window.stopFireworksLoop(), t && t.stop(!1)
  }, window.toggleFireworks = function() {
    t && (t.isRunning ? t.pause() : t.start())
  }
}(), window.initScrollAnimations = function() {
  if (!("IntersectionObserver" in window)) return void document.querySelectorAll(".reveal").forEach(t => {
    t.classList.add("active")
  });
  const t = new IntersectionObserver(e => {
    e.forEach(e => {
      e.isIntersecting && (e.target.classList.add("active"), t.unobserve(e.target))
    })
  }, {
    root: null,
    rootMargin: "0px 0px -50px 0px",
    threshold: .1
  });
  document.querySelectorAll(".section.reveal").forEach(e => {
    t.observe(e)
  });
  document.querySelectorAll(".reveal:not(.section)").forEach(e => {
    t.observe(e)
  })
}, window.initApp = function() {
  "function" == typeof initPerformance && initPerformance(), "function" == typeof initBirthday && initBirthday(), "function" == typeof initTheme && initTheme(), "function" == typeof initIntro && initIntro(), "function" == typeof initMusic && initMusic(), "function" == typeof initLinks && initLinks(), "function" == typeof initTyping && initTyping(), "function" == typeof initAge && initAge(), "function" == typeof initPopup && initPopup(), "function" == typeof initSecret && initSecret(), "function" == typeof initProfileWidgets && initProfileWidgets(), "function" == typeof initSakuraEffect && initSakuraEffect(), "function" == typeof initElectricBorderEffect && initElectricBorderEffect(), "function" == typeof initVisitor && initVisitor(), "function" == typeof initSpotify && initSpotify(), "function" == typeof initCustomCursor && "high" === window.EFFECTS_QUALITY && initCustomCursor(), "function" == typeof initScrollAnimations && initScrollAnimations(), "function" == typeof initMisc && initMisc(), "function" == typeof initCopyButtons && initCopyButtons()
}, window.copyGameID = function(t) {
  const e = document.getElementById(t);
  if (!e) return;
  const n = e.textContent,
    i = e.parentElement.querySelector(".copy-button");
  navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(n).then(() => {
    showCopyFeedback(i)
  }).catch(() => {
    fallbackCopyToClipboard(n, i)
  }) : fallbackCopyToClipboard(n, i)
}, document.addEventListener("DOMContentLoaded", async () => {
  const t = detectIsMobile();
  if ("serviceWorker" in navigator) try {
    const t = (await navigator.serviceWorker.getRegistrations()).map(t => {
      try {
        return t.update()
      } catch (t) {
        return Promise.resolve()
      }
    });
    await Promise.race([Promise.all(t), new Promise(t => setTimeout(t, 600))])
  } catch (t) {}
  t || window.location.hash || window.scrollTo(0, 0);
  const e = document.getElementById("menu-trigger"),
    n = document.getElementById("fluid-menu");
  if (e && n) {
    e.addEventListener("click", () => n.classList.toggle("expanded"));
    n.querySelectorAll(".sub-item").forEach(t => {
      t.addEventListener("click", () => {
        n.classList.remove("expanded")
      })
    })
  }
  window.initApp && "function" == typeof window.initApp && window.initApp(), "IntersectionObserver" in window && initIntersectionObserver(), initVisibilityManager()
});
var _visibilityIntervals = [],
  _visibilityRafCallbacks = [];

function initVisibilityManager() {
  document.addEventListener("visibilitychange", function() {
    document.hidden ? _visibilityIntervals.forEach(function(t) {
      t.stop()
    }) : _visibilityIntervals.forEach(function(t) {
      t.start()
    })
  })
}
window._registerVisibilityInterval = function(t, e, n) {
  const i = {
    id: t,
    fn: e,
    ms: n,
    timerId: null,
    running: !0
  };

  function o() {
    i.timerId = setInterval(i.fn, i.ms), i.running = !0
  }

  function a() {
    i.timerId && (clearInterval(i.timerId), i.timerId = null), i.running = !1
  }
  return o(), _visibilityIntervals.push({
    stop: a,
    start: o,
    interval: i
  }), {
    stop: a,
    resume: o
  }
}, window._registerVisibilityRaf = function(t) {
  var e = null,
    n = !0;

  function i() {
    n = !1, e && (cancelAnimationFrame(e), e = null)
  }

  function o() {
    n || (n = !0)
  }
  return _visibilityRafCallbacks.push({
    stop: i,
    resume: o
  }), {
    stop: i,
    resume: o
  }
}, window.addEventListener("beforeunload", () => {}), document.addEventListener("visibilitychange", () => {
  document.hidden
});
