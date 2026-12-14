try {
    const liveSection = document.getElementById("live");
    if (liveSection && !document.getElementById("live-extras")) {
      const box = document.createElement("div");
      box.id = "live-extras";
      box.style.marginTop = "20px";

      const videoWrap = document.createElement("div");
      videoWrap.style.position = "relative";
      videoWrap.style.paddingBottom = "56.25%";
      videoWrap.style.height = "0";
      videoWrap.style.overflow = "hidden";
      videoWrap.style.borderRadius = "12px";

      const iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube.com/embed/2TJ1Fj4j-Gs";
      iframe.title = "New Stuff – Sakis Zachariades & Soundays";
      iframe.style.position = "absolute";
      iframe.style.top = "0";
      iframe.style.left = "0";
      iframe.style.width = "100%";
      iframe.style.height = "100%";
      iframe.style.border = "0";
      iframe.allowFullscreen = true;

      videoWrap.appendChild(iframe);
      box.appendChild(videoWrap);

      const linksRow = document.createElement("div");
      linksRow.style.display = "flex";
      linksRow.style.flexWrap = "wrap";
      linksRow.style.gap = "10px";
      linksRow.style.marginTop = "14px";

      const aliaLink = document.createElement("a");
      aliaLink.href = "https://album.link/ALIA";
      aliaLink.target = "_blank";
      aliaLink.rel = "noopener";
      aliaLink.textContent = "Listen to ALIA →";
      aliaLink.style.padding = "8px 14px";
      aliaLink.style.background = "#f59e0b";
      aliaLink.style.color = "#000000";
      aliaLink.style.borderRadius = "8px";
      aliaLink.style.fontWeight = "600";
      aliaLink.style.textDecoration = "none";

      const ytLink = document.createElement("a");
      ytLink.href = "https://www.youtube.com/@sakiszachariades";
      ytLink.target = "_blank";
      ytLink.rel = "noopener";
      ytLink.textContent = "YouTube Channel";
      ytLink.style.padding = "8px 14px";
      ytLink.style.background = "rgba(255,255,255,0.12)";
      ytLink.style.color = "#ffffff";
      ytLink.style.borderRadius = "8px";
      ytLink.style.fontWeight = "600";
      ytLink.style.textDecoration = "none";

      linksRow.appendChild(aliaLink);
      linksRow.appendChild(ytLink);
      box.appendChild(linksRow);

      liveSection.appendChild(box);
    }
  } catch (e) {}
