(() => {
  const body = document.body;
  const cursor = document.createElement("div");
  cursor.className = "cursor-heart";
  document.body.appendChild(cursor);

  window.addEventListener("mousemove", (event) => {
    cursor.style.opacity = "1";
    cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
  });

  const setPageReady = () => body.classList.add("page-ready");
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setPageReady);
  } else {
    setPageReady();
  }

  document.querySelectorAll("a[data-transition]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const href = link.getAttribute("href");
      body.classList.add("page-exit");
      setTimeout(() => {
        window.location.href = href;
      }, 420);
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  document.querySelectorAll("[data-hearts]").forEach((container) => {
    const count = Number(container.dataset.hearts) || 12;
    for (let i = 0; i < count; i += 1) {
      const heart = document.createElement("span");
      heart.textContent = "❤";
      const left = Math.random() * 100;
      const duration = 12 + Math.random() * 10;
      const delay = Math.random() * 8;
      const size = 14 + Math.random() * 18;
      heart.style.left = `${left}%`;
      heart.style.animationDuration = `${duration}s`;
      heart.style.animationDelay = `${delay}s`;
      heart.style.fontSize = `${size}px`;
      container.appendChild(heart);
    }
  });

  const bgm = document.querySelector("audio[data-bgm]");
  const audioToggle = document.querySelector("[data-audio-toggle]");
  if (bgm) {
    const storedMute = localStorage.getItem("romanceMuted") === "true";
    if (body.dataset.audio) {
      bgm.src = body.dataset.audio;
    }
    bgm.loop = true;
    bgm.muted = storedMute;
    
    // Restore playback position from previous page
    const storedTime = parseFloat(localStorage.getItem("romanceAudioTime")) || 0;
    if (storedTime > 0) {
      bgm.currentTime = storedTime;
    }
    
    // Save playback position periodically
    setInterval(() => {
      if (!bgm.paused) {
        localStorage.setItem("romanceAudioTime", String(bgm.currentTime));
      }
    }, 500);
    
    if (audioToggle) {
      audioToggle.textContent = storedMute ? "Unmute" : "Mute";
      audioToggle.addEventListener("click", () => {
        bgm.muted = !bgm.muted;
        localStorage.setItem("romanceMuted", String(bgm.muted));
        audioToggle.textContent = bgm.muted ? "Unmute" : "Mute";
        if (!bgm.muted && bgm.paused) {
          bgm.play().catch(() => {});
        }
      });
    }
    if (!storedMute) {
      bgm.play().catch(() => {});
    }
  }

  const parallaxItems = document.querySelectorAll("[data-parallax]");
  if (parallaxItems.length) {
    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY;
      parallaxItems.forEach((item) => {
        const speed = Number(item.dataset.parallax) || 0.15;
        item.style.transform = `translateY(${scrollY * speed}px)`;
      });
    });
  }

  document.querySelectorAll("[data-typewriter]").forEach((element) => {
    const text = element.dataset.text || element.textContent || "";
    const speed = Number(element.dataset.speed) || 28;
    element.textContent = "";
    let index = 0;
    const tick = () => {
      element.textContent = text.slice(0, index);
      index += 1;
      if (index <= text.length) {
        setTimeout(tick, speed);
      }
    };
    setTimeout(tick, 500);
  });

  const petalsContainer = document.querySelector(".petals");
  if (petalsContainer) {
    for (let i = 0; i < 18; i += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      const left = Math.random() * 100;
      const delay = Math.random() * 8;
      const duration = 10 + Math.random() * 10;
      petal.style.left = `${left}%`;
      petal.style.animationDelay = `${delay}s`;
      petal.style.animationDuration = `${duration}s`;
      petalsContainer.appendChild(petal);
    }
  }

  const countdown = document.querySelector("[data-countdown]");
  if (countdown) {
    countdown.textContent = "My cute Pot3to";
  }

  const fireworksCanvas = document.getElementById("fireworks");
  const yesButton = document.getElementById("yesButton");
  const finalMessage = document.getElementById("finalMessage");
  const heartbeat = document.getElementById("heartbeatAudio");

  if (fireworksCanvas && yesButton) {
    const ctx = fireworksCanvas.getContext("2d");
    const resize = () => {
      fireworksCanvas.width = window.innerWidth;
      fireworksCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let particles = [];

    const createBurst = (x, y) => {
      const colors = ["#ffb6c1", "#f5c16c", "#ffffff", "#ff6f91"];
      for (let i = 0; i < 80; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 4;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
      particles = particles.filter((p) => p.alpha > 0.02);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.02;
        p.alpha *= 0.98;
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    };

    draw();

    yesButton.addEventListener("click", () => {
      fireworksCanvas.classList.add("active");
      createBurst(window.innerWidth * 0.3, window.innerHeight * 0.4);
      createBurst(window.innerWidth * 0.7, window.innerHeight * 0.4);
      createBurst(window.innerWidth * 0.5, window.innerHeight * 0.25);
      if (finalMessage) {
        finalMessage.classList.add("visible");
      }
      if (heartbeat) {
        heartbeat.play().catch(() => {});
      }
    });
  }
})();
