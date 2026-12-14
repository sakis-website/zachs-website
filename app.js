document.addEventListener("DOMContentLoaded", () => {
  const data = typeof SITE_DATA !== "undefined" ? SITE_DATA : {};
  const profile = data.profile || {};
  const discography = Array.isArray(data.discography) ? data.discography : [];
  const videos = Array.isArray(data.videos) ? data.videos : [];
  const gallery = Array.isArray(data.gallery) ? data.gallery : [];
  const liveProject = data.liveProject || {};
  const press = Array.isArray(data.press) ? data.press : [];

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== undefined && value !== null) {
      el.textContent = value;
    }
  };

  const setAttr = (id, attr, value) => {
    const el = document.getElementById(id);
    if (el && value) {
      el.setAttribute(attr, value);
    }
  };

  const setImg = (selector, primarySrc, fallbackSrc) => {
    const img = document.querySelector(selector);
    if (!img) return;
    const chosen = primarySrc || fallbackSrc || img.getAttribute("src");
    if (chosen) {
      img.src = chosen;
    }
    img.onerror = () => {
      img.onerror = null;
      if (fallbackSrc && img.getAttribute("src") !== fallbackSrc) {
        img.src = fallbackSrc;
      }
    };
  };

  setImg("#home img", profile.heroPhoto, "assets/photos/strandberg.jpg");
  setImg("#about img", profile.portraitPhoto, "assets/photos/SAKIS.jpg");
  setImg("#live img", profile.livePhoto, "assets/photos/strandberg.jpg");

  setText("hero-bio", profile.shortBio);
  setText("epk-short-bio", profile.shortBio);
  if (profile.featuredYoutubeId) {
    setAttr("hero-video", "src", `https://www.youtube.com/embed/${profile.featuredYoutubeId}`);
  }
  setAttr("blogger-btn", "href", profile.bloggerUrl);
  setAttr("epk-download-btn", "href", profile.epkPdfUrl);

  const bioContainer = document.getElementById("full-bio-container");
  if (bioContainer && Array.isArray(profile.fullBio)) {
    bioContainer.innerHTML = "";
    profile.fullBio.forEach(text => {
      const p = document.createElement("p");
      p.textContent = text;
      bioContainer.appendChild(p);
    });
  }

  const discoGrid = document.getElementById("discography-grid");
  if (discoGrid) {
    discoGrid.innerHTML = "";
    discography.forEach(album => {
      discoGrid.innerHTML += `
        <div class="bg-[#12161f] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between">
          <div>
            <div class="aspect-square bg-slate-900 overflow-hidden">
              <img src="${album.cover}" alt="${album.title}" onerror="this.onerror=null;this.src='assets/photos/strandberg.jpg'" class="w-full h-full object-cover" />
            </div>
            <div class="p-6 space-y-2">
              <div class="text-xs text-amber-400 font-semibold uppercase">${album.year || ""}</div>
              <h3 class="font-display text-xl font-bold text-white">${album.title || ""}</h3>
              <p class="text-sm text-slate-400">${album.description || ""}</p>
            </div>
          </div>
          <div class="px-6 pb-6 flex flex-wrap gap-2 text-xs font-medium">
            <a href="${album.listenUrl || "#"}" target="_blank" rel="noopener" class="px-3 py-1.5 bg-amber-500 text-black rounded">Listen</a>
            <a href="${album.spotifyUrl || "#"}" target="_blank" rel="noopener" class="px-3 py-1.5 bg-white/10 text-white rounded">Spotify</a>
            <a href="${album.youtubeUrl || "#"}" target="_blank" rel="noopener" class="px-3 py-1.5 bg-white/10 text-white rounded">YouTube</a>
          </div>
        </div>
      `;
    });
  }

  const videosGrid = document.getElementById("videos-grid");
  function renderVideos(category = "All") {
    if (!videosGrid) return;
    videosGrid.innerHTML = "";
    const list = category === "All" ? videos : videos.filter(v => v.category === category);
    list.forEach(v => {
      videosGrid.innerHTML += `
        <div class="bg-[#12161f] border border-white/10 rounded-xl overflow-hidden">
          <div class="aspect-video">
            <iframe class="w-full h-full" src="https://www.youtube.com/embed/${v.id}" title="${v.title || ""}" frameborder="0" allowfullscreen loading="lazy"></iframe>
          </div>
          <div class="p-4 flex items-center justify-between">
            <h3 class="font-medium text-white text-sm">${v.title || ""}</h3>
            <span class="text-xs text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded">${v.category || ""}</span>
          </div>
        </div>
      `;
    });
  }
  renderVideos();

  document.querySelectorAll(".video-filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".video-filter-btn").forEach(b => {
        b.classList.remove("bg-amber-500", "text-black");
        b.classList.add("bg-white/10", "text-slate-300");
      });
      btn.classList.add("bg-amber-500", "text-black");
      btn.classList.remove("bg-white/10", "text-slate-300");
      renderVideos(btn.dataset.cat);
    });
  });

  const galleryGrid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  if (galleryGrid) {
    galleryGrid.innerHTML = "";
    gallery.forEach(photo => {
      const div = document.createElement("div");
      div.className = "cursor-pointer overflow-hidden rounded-xl border border-white/10 aspect-[4/3]";
      div.innerHTML = `<img src="${photo.src}" alt="${photo.caption || ""}" onerror="this.onerror=null;this.src='assets/photos/strandberg.jpg'" class="w-full h-full object-cover" />`;
      div.addEventListener("click", () => {
        if (lightboxImg) lightboxImg.src = photo.src;
        if (lightboxCaption) lightboxCaption.textContent = photo.caption || "";
        if (lightbox) lightbox.classList.remove("hidden");
      });
      galleryGrid.appendChild(div);
    });
  }

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener("click", () => lightbox.classList.add("hidden"));
  }
  if (lightbox) {
    lightbox.addEventListener("click", e => {
      if (e.target === lightbox) lightbox.classList.add("hidden");
    });
  }

  setText("live-title", liveProject.title);
  setText("live-lineup", liveProject.lineup);
  setText("live-desc", liveProject.description);
  const ul = document.getElementById("live-highlights");
  if (ul && Array.isArray(liveProject.highlights)) {
    ul.innerHTML = "";
    liveProject.highlights.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });
  }

  const videoId = liveProject.liveVideoId || "2TJ1Fj4j-Gs";
  const videoTitle = liveProject.liveVideoTitle || "New Stuff – Live Studio Session (Sakis Zachariades & Soundays)";
  const aliaUrl = liveProject.aliaUrl || "https://album.link/ALIA";
  const youtubeUrl = liveProject.youtubeUrl || "https://www.youtube.com/@sakiszachariades";

  const liveExtrasHtml = `
    <div id="live-extras" class="mt-6 space-y-4 w-full">
      <div class="rounded-xl overflow-hidden border border-white/10 bg-[#12161f]">
        <div class="aspect-video">
          <iframe class="w-full h-full" src="https://www.youtube.com/embed/${videoId}" title="${videoTitle}" frameborder="0" allowfullscreen loading="lazy"></iframe>
        </div>
        <div class="px-4 py-2.5 text-xs text-slate-300 font-medium">
          ${videoTitle}
        </div>
      </div>
      <div class="flex flex-wrap gap-3 pt-1 text-sm font-medium">
        <a href="${aliaUrl}" target="_blank" rel="noopener" class="px-4 py-2 bg-amber-500 text-black rounded-lg">Listen to ALIA →</a>
        <a href="${youtubeUrl}" target="_blank" rel="noopener" class="px-4 py-2 bg-white/10 text-white rounded-lg">YouTube Channel</a>
      </div>
    </div>
  `;

  let liveTarget =
    document.getElementById("live-highlights") ||
    document.getElementById("live-desc") ||
    document.querySelector("#live .space-y-6, #live .space-y-4, #live");

  if (liveTarget && !document.getElementById("live-extras")) {
    if (liveTarget.id === "live-highlights") {
      liveTarget.insertAdjacentHTML("afterend", liveExtrasHtml);
    } else {
      liveTarget.insertAdjacentHTML("beforeend", liveExtrasHtml);
    }
  }

  const pressGrid = document.getElementById("press-grid");
  if (pressGrid && press.length > 0) {
    pressGrid.innerHTML = "";
    press.forEach(article => {
      pressGrid.innerHTML += `
        <div class="bg-[#12161f] border border-white/10 rounded-xl p-6 flex flex-col justify-between">
          <div class="space-y-2">
            <div class="flex justify-between text-xs">
              <span class="text-amber-400 font-bold uppercase">${article.outlet || ""}</span>
              <span class="text-slate-500">${article.date || ""}</span>
            </div>
            <h3 class="font-display text-xl font-bold text-white">“${article.title || ""}”</h3>
            <p class="text-sm text-slate-400">${article.excerpt || ""}</p>
          </div>
          <div class="pt-4">
            <a href="${article.url || "#"}" target="_blank" rel="noopener" class="text-sm font-semibold text-amber-400 underline">Read Full Feature →</a>
          </div>
        </div>
      `;
    });
  }

  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }
});
